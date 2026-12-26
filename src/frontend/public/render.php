<?php
// render.php — fills the built index.html with a provider or school page's own head tags
// and content before any JavaScript runs.
//
// Reached only through the two detail rules in .htaccess (/providers/<slug> and
// /schools/<slug>). Every other URL still gets index.html from the catch-all rule.
//
// Rules this script must keep:
//   - 404 only when Supabase answers successfully and the row is not there.
//   - Any lookup failure or timeout returns the normal shell with status 200.
//   - Only the public (anon) Supabase key. Only the columns the page displays.
//   - Head tags carry data-rh="true" so react-helmet-async takes them over instead of
//     adding duplicates.
// The text and tags below mirror src/pages/ProviderDetail.tsx. The service, insurance and
// scholarship names come from render-labels.php, which tools/generate_render_labels.mjs
// writes from ProviderDetail.tsx and components/ServiceTag.tsx before every build.
// School pages mirror src/pages/SchoolDetail.tsx the same way (fas_render_school below).

// A file that includes this one may preset these three (used for testing only).
// A web request cannot set them.
if (!isset($RENDER_SUPABASE_URL)) $RENDER_SUPABASE_URL = 'https://twcofgyxiitfvoedftik.supabase.co';
if (!isset($RENDER_SUPABASE_KEY)) $RENDER_SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR3Y29mZ3l4aWl0ZnZvZWRmdGlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAxNzAyNzUsImV4cCI6MjA3NTc0NjI3NX0.pkxp6DBSgQykenv2UZIILZhUY9P6xp-lBNs6Z8NNmdI';
if (!isset($RENDER_PATH)) $RENDER_PATH = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);

const FAS_SITE = 'https://floridaautismservices.com';

// Columns the provider page displays (plus id, which it uses for click tracking).
const FAS_PROVIDER_COLUMNS = [
    'id', 'slug', 'name', 'address', 'city', 'county', 'state', 'zip_code', 'phone', 'email',
    'website', 'latitude', 'longitude', 'services', 'insurances', 'scholarships', 'verified',
    'description', 'rating', 'user_ratings_total', 'featured', 'featured_tier', 'image_url',
    'facebook_url', 'instagram_url', 'youtube_url', 'linkedin_url',
];

// Columns the school page displays.
const FAS_SCHOOL_COLUMNS = [
    'slug', 'name', 'district', 'address', 'city', 'zip', 'phone', 'email', 'director_email',
    'website', 'fes_ua_participant', 'fes_eo_participant', 'ftc_participant', 'pep_participant',
    'is_nonprofit', 'denomination', 'grade_levels', 'accreditation', 'latitude', 'longitude',
    'facebook_url', 'instagram_url', 'x_url', 'youtube_url', 'linkedin_url', 'tiktok_url',
    'description',
];

const FAS_STAR_PATH = 'M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z';

function fas_e($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function fas_send_shell(string $html, int $status = 200): void
{
    http_response_code($status);
    echo $html;
    exit;
}

// Returns ['ok' => bool, 'row' => array|null]. ok is true only when Supabase answered
// with a valid result; row is null when it answered and the listing is not there.
function fas_lookup_provider(string $baseUrl, string $key, string $slug): array
{
    $failed = ['ok' => false, 'row' => null];
    if (!function_exists('curl_init')) return $failed;

    $url = rtrim($baseUrl, '/') . '/rest/v1/resources'
        . '?select=' . implode(',', FAS_PROVIDER_COLUMNS)
        . '&slug=eq.' . rawurlencode($slug)
        . '&resource_type=eq.provider'
        . '&limit=2';

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT_MS => 1500,
        CURLOPT_TIMEOUT_MS => 2500,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_HTTPHEADER => [
            'apikey: ' . $key,
            'Authorization: Bearer ' . $key,
            'Accept: application/json',
        ],
    ]);
    $body = curl_exec($ch);
    $errno = curl_errno($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($errno !== 0 || $status !== 200 || !is_string($body)) return $failed;

    $rows = json_decode($body, true);
    if (!is_array($rows) || ($rows !== [] && !array_is_list($rows))) return $failed;
    if (count($rows) === 0) return ['ok' => true, 'row' => null];
    if (count($rows) !== 1 || !is_array($rows[0]) || ($rows[0]['slug'] ?? null) !== $slug) return $failed;

    // Keep only the listed columns, whatever came back.
    return ['ok' => true, 'row' => array_intersect_key($rows[0], array_flip(FAS_PROVIDER_COLUMNS))];
}

function fas_list($value): array
{
    return is_array($value) ? array_values(array_filter($value, 'is_string')) : [];
}

function fas_tag_cards(array $slugs, array $info, string $type, string $heading): string
{
    if (count($slugs) === 0) return '';
    $tags = '';
    foreach ($slugs as $s) {
        $tagSlug = $info[$s][1] ?? $s;
        if (!isset(FAS_TAG_META[$tagSlug])) continue; // ServiceTag renders nothing for these
        [$name, $color] = FAS_TAG_META[$tagSlug];
        $tags .= '<a class="inline-block" href="/resources/' . $type . 's/' . fas_e($tagSlug) . '">'
            . '<div class="inline-flex items-center rounded-md border px-2.5 py-0.5 ' . fas_e($color)
            . ' cursor-pointer text-xs font-medium transition-colors">' . fas_e($name) . '</div></a>';
    }
    return '<div class="rounded-xl bg-card text-card-foreground border-none shadow-xl"><div class="p-4 sm:p-6 lg:p-8">'
        . '<h2 class="text-lg sm:text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">'
        . '<span class="w-5 h-5"></span>' . fas_e($heading) . '</h2>'
        . '<div class="flex flex-wrap gap-2">' . $tags . '</div></div></div>';
}

function fas_stars(float $rating): string
{
    $full = (int) floor($rating);
    $half = fmod($rating, 1.0) >= 0.5;
    $empty = 5 - $full - ($half ? 1 : 0);
    $svg = fn (string $cls) => '<svg class="w-5 h-5 ' . $cls . '" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="' . FAS_STAR_PATH . '"/></svg>';
    return str_repeat($svg('fill-yellow-400 text-yellow-400'), max(0, $full))
        . ($half ? $svg('fill-yellow-400 text-yellow-400') : '')
        . str_repeat($svg('fill-gray-300 text-gray-300'), max(0, $empty));
}

// The site header's height (57px, 87px from 1024px up) is reserved so the content does
// not move when React draws the real header.
function fas_page_frame(string $inner): string
{
    return '<div class="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">'
        . '<style>.fas-pre-header{height:57px}@media (min-width:1024px){.fas-pre-header{height:87px}}</style>'
        . '<header class="fas-pre-header bg-white border-b border-blue-100 shadow-sm"><div class="px-3 sm:px-4 lg:px-6 py-2">'
        . '<a href="/"><img src="/logo.png" alt="Florida Autism Services" class="h-9 sm:h-10 lg:h-12 w-auto"></a>'
        . '</div></header>'
        . '<main class="min-h-screen">' . $inner . '</main></div>';
}

// ---- School pages ---------------------------------------------------------------------

// Same lookup SchoolDetail.tsx does: schools where slug = <slug>. Returns the same shape
// as fas_lookup_provider. Two rows for one slug is a failure (the React page shows its
// error screen for that), never a 404.
function fas_lookup_school(string $baseUrl, string $key, string $slug): array
{
    $failed = ['ok' => false, 'row' => null];
    if (!function_exists('curl_init')) return $failed;

    $url = rtrim($baseUrl, '/') . '/rest/v1/schools'
        . '?select=' . implode(',', FAS_SCHOOL_COLUMNS)
        . '&slug=eq.' . rawurlencode($slug)
        . '&limit=2';

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT_MS => 1500,
        CURLOPT_TIMEOUT_MS => 2500,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_HTTPHEADER => [
            'apikey: ' . $key,
            'Authorization: Bearer ' . $key,
            'Accept: application/json',
        ],
    ]);
    $body = curl_exec($ch);
    $errno = curl_errno($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($errno !== 0 || $status !== 200 || !is_string($body)) return $failed;

    $rows = json_decode($body, true);
    if (!is_array($rows) || ($rows !== [] && !array_is_list($rows))) return $failed;
    if (count($rows) === 0) return ['ok' => true, 'row' => null];
    if (count($rows) !== 1 || !is_array($rows[0]) || ($rows[0]['slug'] ?? null) !== $slug) return $failed;

    return ['ok' => true, 'row' => array_intersect_key($rows[0], array_flip(FAS_SCHOOL_COLUMNS))];
}

// toTitleCase() in SchoolDetail.tsx: lowercase, then capitalise the first letter after
// each space.
function fas_title_case(string $value): string
{
    $words = explode(' ', mb_strtolower($value, 'UTF-8'));
    foreach ($words as $i => $word) {
        if ($word === '') continue;
        $words[$i] = mb_strtoupper(mb_substr($word, 0, 1, 'UTF-8'), 'UTF-8') . mb_substr($word, 1, null, 'UTF-8');
    }
    return implode(' ', $words);
}

// A number the way JavaScript prints it inside a string (28, not 28.0).
function fas_num($value): string
{
    if (is_string($value)) return $value;
    if (is_int($value)) return (string) $value;
    $text = json_encode($value);
    return is_string($text) ? preg_replace('/\.0$/', '', $text) : '';
}

// The badge ServiceTag.tsx draws; nothing for a slug it does not define.
function fas_school_tag(string $slug, string $type, bool $large): string
{
    if (!isset(FAS_TAG_META[$slug])) return '';
    [$name, $color] = FAS_TAG_META[$slug];
    return '<a class="inline-block" href="/resources/' . $type . 's/' . fas_e($slug) . '">'
        . '<div class="inline-flex items-center rounded-md border ' . ($large ? '' : 'px-2.5 py-0.5 ') . fas_e($color)
        . ' cursor-pointer ' . ($large ? 'text-sm px-3 py-1.5 font-semibold' : 'text-xs font-medium')
        . ' transition-colors">' . fas_e($name) . '</div></a>';
}

// Sends the school page (or its 404) and exits. Same text, tags and order as
// SchoolDetail.tsx, no icons or scripts.
function fas_render_school(string $shell, string $rootMarker, string $slug, array $scholarshipNames, string $baseUrl, string $key): void
{
    $result = fas_lookup_school($baseUrl, $key, $slug);
    if (!$result['ok']) {
        fas_send_shell($shell); // lookup failed or timed out: never a 404
    }

    $buttonBase = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors';
    $backLabel = '<span class="hidden sm:inline">Back to Find Schools</span><span class="sm:hidden">Back</span>';

    // ---- School is not there: real 404, same "School Not Found" screen as the React page.
    if ($result['row'] === null) {
        $head = '<meta data-rh="true" name="robots" content="noindex">';
        $body = '<div class="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">'
            . '<div class="rounded-xl border bg-card text-card-foreground shadow max-w-2xl w-full"><div class="p-6 sm:p-12 text-center">'
            . '<div class="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-4"></div>'
            . '<h2 class="text-xl sm:text-2xl font-bold text-gray-900 mb-4">School Not Found</h2>'
            . '<p class="text-gray-600 mb-6">The school you&#039;re looking for could not be found.</p>'
            . '<a href="/schools"><span class="' . $buttonBase . ' bg-primary text-primary-foreground shadow h-9 px-4 py-2">'
            . '<span class="w-4 h-4 mr-2"></span>' . $backLabel . '</span></a>'
            . '</div></div></div>';

        $html = preg_replace('#<title>.*?</title>#s', '<title>School Not Found | Florida Autism Services Directory</title>', $shell, 1);
        $html = str_replace('</head>', $head . "\n  </head>", $html);
        $html = str_replace($rootMarker, '<div id="root">' . fas_page_frame($body) . '</div>', $html);
        if (!is_string($html) || $html === '') {
            fas_send_shell($shell);
        }
        fas_send_shell($html, 404);
    }

    // ---- School found.
    $s = $result['row'];
    $text = fn (string $column): string => is_string($s[$column] ?? null) ? $s[$column] : '';
    $name = $text('name');
    $city = $text('city');
    $district = $text('district');
    $address = $text('address');
    $zip = $text('zip');
    $phone = $text('phone');
    $email = $text('email') !== '' ? $text('email') : $text('director_email');
    $website = $text('website');
    $denomination = $text('denomination');
    $gradeLevels = $text('grade_levels');
    $accreditation = $text('accreditation');
    $description = $text('description');
    $isNonprofit = !empty($s['is_nonprofit']);
    $lat = is_numeric($s['latitude'] ?? null) ? $s['latitude'] : null;
    $lng = is_numeric($s['longitude'] ?? null) ? $s['longitude'] : null;
    $hasCoordinates = $lat !== null && $lng !== null && (float) $lat != 0.0 && (float) $lng != 0.0;
    $pageUrl = FAS_SITE . '/schools/' . $slug;

    $scholarshipSlugs = [];
    if (!empty($s['fes_ua_participant'])) $scholarshipSlugs[] = 'fes-ua';
    if (!empty($s['fes_eo_participant'])) $scholarshipSlugs[] = 'fes-eo';
    if (!empty($s['ftc_participant'])) $scholarshipSlugs[] = 'ftc';
    if (!empty($s['pep_participant'])) $scholarshipSlugs[] = 'pep';

    $accreditationCodes = $accreditation !== ''
        ? array_map(fn ($code) => mb_strtolower(trim($code), 'UTF-8'), explode(',', $accreditation))
        : [];

    // Head tags: same text as the <Helmet> block in SchoolDetail.tsx.
    $schoolName = fas_title_case($name);
    $cityName = $city !== '' ? $city : 'Florida';
    $scholarshipText = count($scholarshipSlugs) > 0
        ? 'Accepts ' . implode(', ', array_map(fn ($x) => $scholarshipNames[$x] ?? strtoupper($x), $scholarshipSlugs)) . ' scholarships.'
        : '';
    $pageTitle = $schoolName . ' | Private School in ' . $cityName . ', FL';
    $pageDescription = $schoolName . ' is a private school in ' . $cityName . ', Florida'
        . ($denomination !== '' ? ' (' . $denomination . ')' : '') . '. ' . $scholarshipText . ' '
        . ($gradeLevels !== '' ? 'Grades: ' . $gradeLevels . '.' : '')
        . ' Find contact info, location, and enrollment details.';
    $keywords = $schoolName . ', private school ' . $cityName . ', Florida private schools, '
        . ($denomination !== '' ? $denomination . ' school, ' : '') . 'autism friendly schools, '
        . implode(', ', array_map(fn ($x) => $scholarshipNames[$x] ?? '', $scholarshipSlugs));
    $websiteHref = $website !== '' ? (strncmp($website, 'http', 4) === 0 ? $website : 'https://' . $website) : '';

    $ld = [
        '@context' => 'https://schema.org',
        '@type' => 'EducationalOrganization',
        'name' => $schoolName,
        'description' => 'Private school serving students in ' . $cityName . ', Florida',
        'url' => $pageUrl,
    ];
    if ($website !== '') $ld['sameAs'] = $websiteHref;
    $ld['address'] = ['@type' => 'PostalAddress', 'addressLocality' => $cityName, 'addressRegion' => 'FL', 'addressCountry' => 'US'];
    if ($address !== '') $ld['address']['streetAddress'] = $address;
    if ($zip !== '') $ld['address']['postalCode'] = $zip;
    if ($phone !== '') $ld['telephone'] = $phone;
    if ($email !== '') $ld['email'] = $email;
    if ($hasCoordinates) $ld['geo'] = ['@type' => 'GeoCoordinates', 'latitude' => $lat, 'longitude' => $lng];
    if ($isNonprofit) $ld['nonprofitStatus'] = 'Nonprofit501c3';
    if ($denomination !== '') $ld['additionalType'] = 'ReligiousOrganization';
    $ld['areaServed'] = ['@type' => 'State', 'name' => 'Florida'];

    $breadcrumb = [
        '@context' => 'https://schema.org',
        '@type' => 'BreadcrumbList',
        'itemListElement' => [
            ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => FAS_SITE],
            ['@type' => 'ListItem', 'position' => 2, 'name' => 'Find Schools', 'item' => FAS_SITE . '/schools'],
            ['@type' => 'ListItem', 'position' => 3, 'name' => $schoolName, 'item' => $pageUrl],
        ],
    ];

    $jsonFlags = JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE | JSON_HEX_TAG;
    $ldJson = json_encode($ld, $jsonFlags);
    $breadcrumbJson = json_encode($breadcrumb, $jsonFlags);
    $rowJson = json_encode($s, $jsonFlags | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
    if ($ldJson === false || $breadcrumbJson === false || $rowJson === false) {
        fas_send_shell($shell);
    }

    $nl = "\n    ";
    $head = '<meta data-rh="true" name="description" content="' . fas_e($pageDescription) . '">' . $nl
        . '<meta data-rh="true" name="keywords" content="' . fas_e($keywords) . '">' . $nl
        . '<link data-rh="true" rel="canonical" href="' . fas_e($pageUrl) . '">' . $nl
        . '<meta data-rh="true" property="og:title" content="' . fas_e($pageTitle) . '">' . $nl
        . '<meta data-rh="true" property="og:description" content="' . fas_e($pageDescription) . '">' . $nl
        . '<meta data-rh="true" property="og:type" content="place">' . $nl
        . '<meta data-rh="true" property="og:url" content="' . fas_e($pageUrl) . '">' . $nl
        . '<meta data-rh="true" property="og:site_name" content="Florida Autism Services Directory">' . $nl
        . '<meta data-rh="true" name="twitter:card" content="summary">' . $nl
        . '<meta data-rh="true" name="twitter:title" content="' . fas_e($pageTitle) . '">' . $nl
        . '<meta data-rh="true" name="twitter:description" content="' . fas_e($pageDescription) . '">' . $nl
        . ($hasCoordinates
            ? '<meta data-rh="true" name="geo.position" content="' . fas_e(fas_num($lat) . ';' . fas_num($lng)) . '">' . $nl
                . '<meta data-rh="true" name="geo.region" content="US-FL">' . $nl
                . '<meta data-rh="true" name="geo.placename" content="' . fas_e($cityName) . '">' . $nl
            : '')
        . '<script data-rh="true" type="application/ld+json">' . $ldJson . '</script>' . $nl
        . '<script data-rh="true" type="application/ld+json">' . $breadcrumbJson . '</script>';

    // ---- Visible content.
    $telHref = 'tel:' . preg_replace('/[^0-9]/', '', $phone);
    $directionsHref = $hasCoordinates ? 'https://www.google.com/maps/dir/?api=1&destination=' . fas_num($lat) . ',' . fas_num($lng) : '';
    $card = 'rounded-xl bg-card text-card-foreground border-none shadow-xl';
    $outlineButton = $buttonBase . ' border border-input bg-background shadow-sm px-4 py-2 w-full justify-start h-11 sm:h-10';
    $iconGap = '<span class="w-4 h-4 mr-2 flex-shrink-0"></span>';
    $rowIcon = '<span class="w-5 h-5 mt-0.5 flex-shrink-0"></span>';
    $spinner = '<div class="h-full flex items-center justify-center bg-gray-100"><div class="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div></div>';
    $directionsButton = '<a href="' . fas_e($directionsHref) . '" target="_blank" rel="noopener noreferrer" class="w-full">'
        . '<span class="' . $buttonBase . ' text-primary-foreground shadow h-9 px-4 py-2 w-full bg-purple-600 hover:bg-purple-700">' . $iconGap . 'Get Directions</span></a>';

    $headerBadges = '';
    foreach ($scholarshipSlugs as $x) $headerBadges .= fas_school_tag($x, 'scholarship', false);
    $headerBadgeClass = 'inline-flex items-center rounded-md border shadow cursor-pointer text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 font-semibold transition-colors';
    $headerBadgeIcon = '<span class="w-3 sm:w-3.5 h-3 sm:h-3.5 mr-1"></span>';
    if ($isNonprofit) {
        $headerBadges .= '<a href="/resources/school-types/nonprofit"><div class="' . $headerBadgeClass . ' bg-cyan-100 text-cyan-800 border-cyan-200 hover:bg-cyan-200">'
            . $headerBadgeIcon . 'Nonprofit</div></a>';
    }
    if ($denomination !== '') {
        $denominationSlug = preg_replace('/[^a-z0-9]+/', '-', mb_strtolower($denomination, 'UTF-8'));
        $headerBadges .= '<a href="/resources/denominations/' . fas_e($denominationSlug) . '"><div class="' . $headerBadgeClass . ' bg-indigo-100 text-indigo-800 border-indigo-200 hover:bg-indigo-200">'
            . $headerBadgeIcon . '<span class="max-w-[100px] sm:max-w-none truncate">' . fas_e($denomination) . '</span></div></a>';
    }

    $mobileMap = '';
    if ($hasCoordinates) {
        $mobileMap = '<div class="lg:hidden"><div class="' . $card . ' overflow-hidden"><div class="h-[200px] sm:h-[250px] relative">' . $spinner . '</div>'
            . '<div class="p-3 sm:p-4">' . $directionsButton . '</div></div></div>';
    }

    $info = '';
    if ($address !== '') {
        $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div class="min-w-0 flex-1">'
            . '<p class="font-medium text-gray-900">Address</p><p class="text-gray-600 break-words">' . fas_e($address) . '</p>'
            . '<p class="text-gray-600">' . fas_e($city) . ', FL ' . fas_e($zip) . '</p></div></div>';
    }
    if ($phone !== '') {
        $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div><p class="font-medium text-gray-900">Phone</p>'
            . '<a href="' . fas_e($telHref) . '" class="text-purple-600 hover:text-purple-700">' . fas_e($phone) . '</a></div></div>';
    }
    if ($email !== '') {
        $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div class="min-w-0 flex-1"><p class="font-medium text-gray-900">Email</p>'
            . '<div class="flex items-center gap-2"><a href="mailto:' . fas_e($email) . '" class="text-purple-600 hover:text-purple-700 break-all">' . fas_e($email) . '</a>'
            . '<span class="p-1.5 flex-shrink-0"><span class="block w-4 h-4"></span></span></div></div></div>';
    }
    if ($website !== '') {
        $websiteLabel = preg_replace('#/$#', '', preg_replace('#^https?://#', '', $website));
        $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div class="min-w-0 flex-1"><p class="font-medium text-gray-900">Website</p>'
            . '<a href="' . fas_e($websiteHref) . '" target="_blank" rel="noopener noreferrer" class="text-purple-600 hover:text-purple-700 inline-flex items-center gap-1 break-all">'
            . '<span class="sm:hidden">Visit Website</span><span class="hidden sm:inline">' . fas_e($websiteLabel) . '</span><span class="w-3 h-3 flex-shrink-0"></span></a></div></div>';
    }
    // Social media row: same order and classes as SocialLinksDisplay.
    $socialConfig = [
        'facebook_url' => ['Facebook', 'bg-blue-100 hover:bg-blue-200 text-blue-600'],
        'instagram_url' => ['Instagram', 'bg-pink-100 hover:bg-pink-200 text-pink-600'],
        'youtube_url' => ['YouTube', 'bg-red-600 hover:bg-red-700 text-white'],
        'linkedin_url' => ['LinkedIn', 'bg-blue-100 hover:bg-blue-200 text-blue-700'],
        'x_url' => ['X', 'bg-gray-900 hover:bg-black text-white'],
        'tiktok_url' => ['TikTok', 'bg-gray-900 hover:bg-black text-white'],
    ];
    $socialUrls = [];
    foreach ($socialConfig as $column => $unused) {
        if ($text($column) !== '') $socialUrls[$column] = $text($column);
    }
    if (count($socialUrls) > 0) {
        $socialLinks = '';
        foreach ($socialUrls as $column => $url) {
            if (trim($url) === '') continue;
            $socialLinks .= '<a href="' . fas_e(strncmp($url, 'http', 4) === 0 ? $url : 'https://' . $url) . '" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-full '
                . $socialConfig[$column][1] . ' flex items-center justify-center transition-colors" aria-label="Visit ' . $socialConfig[$column][0] . '"><span class="w-4 h-4"></span></a>';
        }
        $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div><p class="font-medium text-gray-900">Social Media</p>'
            . ($socialLinks !== '' ? '<div class="flex items-center gap-2 ">' . $socialLinks . '</div>' : '') . '</div></div>';
    }
    if ($gradeLevels !== '') {
        $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div><p class="font-medium text-gray-900">Grade Levels</p>'
            . '<p class="text-gray-600">' . fas_e($gradeLevels) . '</p></div></div>';
    }
    if (count($accreditationCodes) > 0) {
        $accreditationTags = '';
        foreach ($accreditationCodes as $code) $accreditationTags .= fas_school_tag($code, 'accreditation', false);
        $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div class="min-w-0 flex-1"><p class="font-medium text-gray-900 mb-2">Accreditation</p>'
            . '<div class="flex flex-wrap gap-1.5 sm:gap-2">' . $accreditationTags . '</div></div></div>';
    }

    $main = '<div class="' . $card . '"><div class="p-4 sm:p-6 lg:p-8">'
        . '<h2 class="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">School Information</h2>'
        . '<div class="space-y-4 sm:space-y-5">' . $info . '</div></div></div>';
    if ($description !== '') {
        $main .= '<div class="' . $card . '"><div class="p-4 sm:p-6 lg:p-8">'
            . '<h2 class="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">About This School</h2>'
            . '<p class="text-gray-600 leading-relaxed whitespace-pre-line">' . fas_e($description) . '</p></div></div>';
    }
    if (count($scholarshipSlugs) === 0) {
        $scholarshipBody = '<div class="p-4 sm:p-6 bg-gray-50 rounded-lg border border-gray-200 text-center">'
            . '<p class="text-gray-600 text-sm sm:text-base">This school does not currently participate in Florida scholarship programs.</p>'
            . '<p class="text-xs sm:text-sm text-gray-500 mt-2">Contact the school directly to inquire about tuition assistance options.</p></div>';
    } else {
        $scholarshipBody = '<div class="flex flex-wrap gap-2 sm:gap-3">';
        foreach ($scholarshipSlugs as $x) $scholarshipBody .= fas_school_tag($x, 'scholarship', true);
        $scholarshipBody .= '</div>';
    }
    $main .= '<div class="' . $card . '"><div class="p-4 sm:p-6 lg:p-8">'
        . '<h2 class="text-lg sm:text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"><span class="w-5 h-5"></span>Accepted Scholarships</h2>'
        . $scholarshipBody . '</div></div>';

    $side = '';
    if ($hasCoordinates) {
        $side .= '<div class="' . $card . ' overflow-hidden hidden lg:block"><div class="h-[300px] relative">' . $spinner . '</div>'
            . '<div class="p-4">' . $directionsButton . '</div></div>';
    }
    $actions = '';
    if ($phone !== '') $actions .= '<a href="' . fas_e($telHref) . '" class="block"><span class="' . $outlineButton . '">' . $iconGap . 'Call School</span></a>';
    if ($email !== '') $actions .= '<span class="' . $outlineButton . '">' . $iconGap . 'Copy Email</span>';
    if ($website !== '') $actions .= '<a href="' . fas_e($websiteHref) . '" target="_blank" rel="noopener noreferrer" class="block"><span class="' . $outlineButton . '">' . $iconGap . 'Visit Website</span></a>';
    $side .= '<div class="' . $card . '"><div class="p-4 sm:p-6"><h3 class="font-semibold text-gray-900 mb-3 sm:mb-4">Quick Actions</h3>'
        . '<div class="space-y-2 sm:space-y-3">' . $actions . '</div></div></div>';

    $body = '<div class="min-h-screen bg-gradient-to-b from-purple-50 to-white pb-8 sm:pb-12">'
        . '<div class="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-8 sm:py-10 lg:py-12"><div class="max-w-5xl mx-auto px-4 sm:px-6">'
        . '<a href="/schools"><span class="' . $buttonBase . ' h-9 px-4 py-2 text-white hover:bg-white/20 mb-3 sm:mb-4 -ml-2 sm:ml-0">'
        . '<span class="w-4 h-4 mr-1 sm:mr-2 flex-shrink-0"></span>' . $backLabel . '</span></a>'
        . '<div class="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">' . $headerBadges . '</div>'
        . '<h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2">' . fas_e($schoolName) . '</h1>'
        . '<p class="text-purple-100 text-base sm:text-lg">' . fas_e($city) . ', ' . fas_e($district) . '</p>'
        . '</div></div>'
        . '<div class="max-w-5xl mx-auto px-4 sm:px-6 -mt-4 sm:-mt-6"><div class="grid lg:grid-cols-3 gap-4 sm:gap-6">'
        . $mobileMap
        . '<div class="lg:col-span-2 space-y-4 sm:space-y-6">' . $main . '</div>'
        . '<div class="space-y-4 sm:space-y-6">' . $side . '</div>'
        . '</div></div></div>';

    // The row the page was drawn from, so SchoolDetail can show it at once and then refetch.
    $embedded = '<script type="application/json" id="fas-embedded-school">' . $rowJson . '</script>';

    $html = preg_replace_callback('#<title>.*?</title>#s', fn () => '<title>' . fas_e($pageTitle) . '</title>', $shell, 1);
    // Drop the shell's generic copies of tags this page sets itself.
    $html = preg_replace('#[ \t]*<meta (?:property="og:(?:title|type|url)"|name="(?:keywords|twitter:(?:card|title))") [^>]*>\r?\n?#', '', $html);
    $html = str_replace('</head>', '  ' . $head . "\n  </head>", $html);
    $html = str_replace($rootMarker, '<div id="root">' . fas_page_frame($body) . '</div>' . "\n    " . $embedded, $html);
    if (!is_string($html) || $html === '') {
        fas_send_shell($shell);
    }
    fas_send_shell($html, 200);
}

// ---------------------------------------------------------------------------------------

ini_set('serialize_precision', '-1');
header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('CDN-Cache-Control: no-store');
header('Pragma: no-cache');
header('Expires: 0');

$shell = @file_get_contents(__DIR__ . '/index.html');
if ($shell === false || $shell === '') {
    http_response_code(503);
    header('Retry-After: 60');
    exit;
}

// Only /providers/<slug> and /schools/<slug>, and only valid slug characters. Anything
// else: normal shell.
if (!is_string($RENDER_PATH) || !preg_match('#^/(providers|schools)/([a-z0-9-]{1,200})/?$#', $RENDER_PATH, $m)) {
    fas_send_shell($shell);
}
$kind = $m[1];
$slug = $m[2];

$rootMarker = '<div id="root"></div>';
if (substr_count($shell, $rootMarker) !== 1 || substr_count($shell, '</head>') !== 1) {
    fas_send_shell($shell);
}

// Names for the tags. If the generated file is missing or incomplete: normal shell.
$labels = @include __DIR__ . '/render-labels.php';
foreach (['services', 'insurances', 'scholarships', 'tags'] as $labelKey) {
    if (!is_array($labels) || !isset($labels[$labelKey]) || !is_array($labels[$labelKey]) || count($labels[$labelKey]) === 0) {
        fas_send_shell($shell);
    }
}
define('FAS_SERVICE_INFO', $labels['services']);       // database slug => [title, ServiceTag slug]
define('FAS_INSURANCE_INFO', $labels['insurances']);
define('FAS_SCHOLARSHIP_INFO', $labels['scholarships']);
define('FAS_TAG_META', $labels['tags']);               // ServiceTag slug => [name, colour classes]

if ($kind === 'schools') {
    if (!isset($labels['school_scholarships']) || !is_array($labels['school_scholarships']) || count($labels['school_scholarships']) === 0) {
        fas_send_shell($shell);
    }
    fas_render_school($shell, $rootMarker, $slug, $labels['school_scholarships'], $RENDER_SUPABASE_URL, $RENDER_SUPABASE_KEY); // exits
}

$result = fas_lookup_provider($RENDER_SUPABASE_URL, $RENDER_SUPABASE_KEY, $slug);
if (!$result['ok']) {
    fas_send_shell($shell); // lookup failed or timed out: never a 404
}

$buttonBase = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors';

// ---- Listing is not there: real 404, same "Provider Not Found" screen as the React page.
if ($result['row'] === null) {
    $head = '<meta data-rh="true" name="robots" content="noindex, follow">';
    $body = '<div class="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">'
        . '<div class="rounded-xl border bg-card text-card-foreground shadow max-w-2xl w-full"><div class="p-8 sm:p-12 text-center">'
        . '<div class="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4"></div>'
        . '<h2 class="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Provider Not Found</h2>'
        . '<p class="text-gray-600 mb-6">The provider you&#039;re looking for could not be found.</p>'
        . '<a href="/providers"><span class="' . $buttonBase . ' bg-primary text-primary-foreground shadow h-9 px-4 py-2">'
        . '<span class="w-4 h-4 mr-2"></span>Back to Find Providers</span></a>'
        . '</div></div></div>';

    $html = preg_replace('#<title>.*?</title>#s', '<title>Provider Not Found | Florida Autism Services Directory</title>', $shell, 1);
    $html = str_replace('</head>', $head . "\n  </head>", $html);
    $html = str_replace($rootMarker, '<div id="root">' . fas_page_frame($body) . '</div>', $html);
    fas_send_shell($html, 404);
}

// ---- Listing found.
$p = $result['row'];
$name = is_string($p['name'] ?? null) ? $p['name'] : '';
$city = is_string($p['city'] ?? null) ? $p['city'] : '';
$county = is_string($p['county'] ?? null) ? $p['county'] : '';
$state = is_string($p['state'] ?? null) && $p['state'] !== '' ? $p['state'] : 'FL';
$zip = is_string($p['zip_code'] ?? null) ? $p['zip_code'] : '';
$address = is_string($p['address'] ?? null) ? $p['address'] : '';
$phone = is_string($p['phone'] ?? null) ? $p['phone'] : '';
$email = is_string($p['email'] ?? null) ? $p['email'] : '';
$website = is_string($p['website'] ?? null) ? $p['website'] : '';
$description = is_string($p['description'] ?? null) ? $p['description'] : '';
$services = fas_list($p['services'] ?? null);
$insurances = fas_list($p['insurances'] ?? null);
$scholarships = fas_list($p['scholarships'] ?? null);
$lat = is_numeric($p['latitude'] ?? null) ? (float) $p['latitude'] : null;
$lng = is_numeric($p['longitude'] ?? null) ? (float) $p['longitude'] : null;
$hasCoordinates = $lat && $lng;
$pageUrl = FAS_SITE . '/providers/' . $slug;

$tier = strtolower(is_string($p['featured_tier'] ?? null) ? $p['featured_tier'] : '');
$featuredTier = (!empty($p['featured']) && in_array($tier, ['basic', 'enhanced', 'premium'], true)) ? $tier : null;

// Head tags: same text as the <Helmet> block in ProviderDetail.tsx.
$title = $name !== '' ? $name . ' | Florida Autism Services' : 'Provider Details | Florida Autism Services';
if ($name !== '') {
    $serviceTitles = array_map(fn ($s) => FAS_SERVICE_INFO[$s][0] ?? $s, array_slice($services, 0, 3));
    $metaDescription = $name . ' in ' . ($city !== '' ? $city : 'Florida') . '. '
        . (count($services) > 0 ? 'Services: ' . implode(', ', $serviceTitles) . '.' : '')
        . ' Find contact info, location, and accepted insurance.';
    $ogDescription = $name . ' - Autism services provider in ' . ($city !== '' ? $city : 'Florida');
} else {
    $metaDescription = 'View provider details on Florida Autism Services Directory.';
    $ogDescription = 'View provider details';
}
$ogTitle = $name !== '' ? $name : 'Provider Details';

$ld = [
    '@context' => 'https://schema.org',
    '@type' => 'LocalBusiness',
    'name' => $name,
    'address' => ['@type' => 'PostalAddress', 'addressLocality' => $city, 'addressRegion' => 'FL', 'addressCountry' => 'US'],
];
if ($phone !== '') $ld['telephone'] = $phone;
$ld['url'] = $website !== '' ? $website : $pageUrl;
if ($hasCoordinates) $ld['geo'] = ['@type' => 'GeoCoordinates', 'latitude' => $lat, 'longitude' => $lng];

$jsonFlags = JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE | JSON_HEX_TAG;
$ldJson = json_encode($ld, $jsonFlags);
$rowJson = json_encode($p, $jsonFlags | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
if ($ldJson === false || $rowJson === false) {
    fas_send_shell($shell);
}

$head = '<meta data-rh="true" name="description" content="' . fas_e($metaDescription) . '">' . "\n"
    . '    <link data-rh="true" rel="canonical" href="' . fas_e($pageUrl) . '">' . "\n"
    . '    <meta data-rh="true" property="og:title" content="' . fas_e($ogTitle) . '">' . "\n"
    . '    <meta data-rh="true" property="og:description" content="' . fas_e($ogDescription) . '">' . "\n"
    . '    <meta data-rh="true" property="og:type" content="website">' . "\n"
    . '    <meta data-rh="true" property="og:url" content="' . fas_e($pageUrl) . '">' . "\n"
    . '    <meta data-rh="true" property="og:site_name" content="Florida Autism Services Directory">' . "\n"
    . '    <meta data-rh="true" name="twitter:card" content="summary">' . "\n"
    . '    <meta data-rh="true" name="twitter:title" content="' . fas_e($ogTitle) . '">' . "\n"
    . '    <script data-rh="true" type="application/ld+json">' . $ldJson . '</script>';

// ---- Visible content: same text and order as ProviderDetail.tsx, no icons or scripts.
$websiteHref = $website !== '' ? (strncmp($website, 'http', 4) === 0 ? $website : 'https://' . $website) : '';
$telHref = 'tel:' . preg_replace('/[^0-9]/', '', $phone);
$directionsHref = $hasCoordinates ? 'https://www.google.com/maps/dir/?api=1&destination=' . json_encode($lat) . ',' . json_encode($lng) : '';
$card = 'rounded-xl bg-card text-card-foreground border-none shadow-xl';
$outlineButton = $buttonBase . ' border border-input bg-background shadow-sm h-9 px-4 py-2 w-full justify-start';
$iconGap = '<span class="w-4 h-4 mr-2 flex-shrink-0"></span>';
$rowIcon = '<span class="w-5 h-5 mt-0.5 flex-shrink-0"></span>';

$headerBadges = '';
if (count($services) > 0) {
    foreach (array_slice($services, 0, 4) as $s) {
        if (!isset(FAS_SERVICE_INFO[$s])) continue;
        $headerBadges .= '<div class="inline-flex items-center rounded-md border px-2.5 py-0.5 font-semibold transition-colors shadow bg-white/20 text-white border-white/30 text-xs sm:text-sm">'
            . fas_e(FAS_SERVICE_INFO[$s][0]) . '</div>';
    }
    if (count($services) > 4) {
        $headerBadges .= '<div class="inline-flex items-center rounded-md border px-2.5 py-0.5 font-semibold transition-colors shadow bg-white/20 text-white border-white/30 text-xs sm:text-sm">+'
            . (count($services) - 4) . ' more</div>';
    }
    $headerBadges = '<div class="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">' . $headerBadges . '</div>';
}

$featuredBadge = '';
if ($featuredTier === 'premium') {
    $featuredBadge = '<span class="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-200 to-yellow-100 text-amber-800 border border-amber-400 shadow-md flex-shrink-0 mt-1 sm:mt-0">&#11088; Premium Partner</span>';
} elseif ($featuredTier !== null) {
    $featuredBadge = '<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs sm:text-sm font-bold bg-amber-100 text-amber-700 border border-amber-300 shadow-sm flex-shrink-0 mt-1 sm:mt-0">&#11088; Featured</span>';
}
$verifiedGap = !empty($p['verified']) ? '<span class="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 mt-1 sm:mt-0"></span>' : '';

$ratingHtml = '';
if (is_numeric($p['rating'] ?? null)) {
    $rating = (float) $p['rating'];
    $reviews = is_numeric($p['user_ratings_total'] ?? null) ? (int) $p['user_ratings_total'] : 0;
    $ratingHtml = '<div class="mt-2 sm:mt-3 flex items-center gap-2">'
        . '<img src="https://www.google.com/favicon.ico" alt="Google" class="w-4 h-4 sm:w-5 sm:h-5">'
        . '<div class="flex items-center gap-2 text-white [&amp;_span]:text-white"><div class="flex items-center gap-0.5">' . fas_stars($rating) . '</div>'
        . '<span class="text-base text-gray-600 font-medium">' . number_format($rating, 1) . ' (' . ($reviews >= 5 ? '5+' : number_format($reviews)) . ')</span></div></div>';
}

$info = '';
if ($address !== '' || $city !== '') {
    $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div class="min-w-0 flex-1">'
        . '<p class="font-medium text-gray-900">Address</p><p class="text-gray-600 break-words">'
        . ($address !== '' ? fas_e($address) . '<br>' : '')
        . fas_e($city) . ', ' . fas_e($state) . ' ' . fas_e($zip) . '</p>'
        . ($hasCoordinates ? '<a href="' . fas_e($directionsHref) . '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-teal-600 hover:text-teal-700 text-sm mt-1"><span class="w-3 h-3"></span>Get Directions</a>' : '')
        . '</div></div>';
}
if ($phone !== '') {
    $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div><p class="font-medium text-gray-900">Phone</p>'
        . '<a href="' . fas_e($telHref) . '" class="text-teal-600 hover:text-teal-700">' . fas_e($phone) . '</a></div></div>';
}
if ($email !== '') {
    $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div class="min-w-0 flex-1"><p class="font-medium text-gray-900">Email</p>'
        . '<div class="flex items-center gap-2"><span class="text-gray-600 break-all text-sm sm:text-base">' . fas_e($email) . '</span><span class="p-1 flex-shrink-0"><span class="block w-4 h-4"></span></span></div></div></div>';
}
if ($website !== '') {
    $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div><p class="font-medium text-gray-900">Website</p>'
        . '<a href="' . fas_e($websiteHref) . '" target="_blank" rel="noopener noreferrer" class="text-teal-600 hover:text-teal-700 inline-flex items-center gap-1">Visit Website<span class="w-3 h-3"></span></a></div></div>';
}
// Social media row: featured listings only, same order and classes as SocialLinksDisplay.
$socialConfig = [
    'facebook_url' => ['Facebook', 'bg-blue-100 hover:bg-blue-200 text-blue-600'],
    'instagram_url' => ['Instagram', 'bg-pink-100 hover:bg-pink-200 text-pink-600'],
    'youtube_url' => ['YouTube', 'bg-red-600 hover:bg-red-700 text-white'],
    'linkedin_url' => ['LinkedIn', 'bg-blue-100 hover:bg-blue-200 text-blue-700'],
];
$socialUrls = [];
foreach ($socialConfig as $column => $unused) {
    if (is_string($p[$column] ?? null) && $p[$column] !== '') $socialUrls[$column] = $p[$column];
}
if ($featuredTier !== null && count($socialUrls) > 0) {
    $socialLinks = '';
    foreach ($socialUrls as $column => $url) {
        if (trim($url) === '') continue;
        $socialLinks .= '<a href="' . fas_e(strncmp($url, 'http', 4) === 0 ? $url : 'https://' . $url) . '" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-full '
            . $socialConfig[$column][1] . ' flex items-center justify-center transition-colors" aria-label="Visit ' . $socialConfig[$column][0] . '"><span class="w-4 h-4"></span></a>';
    }
    $info .= '<div class="flex items-start gap-3">' . $rowIcon . '<div><p class="font-medium text-gray-900">Social Media</p>'
        . ($socialLinks !== '' ? '<div class="flex items-center gap-2 ">' . $socialLinks . '</div>' : '') . '</div></div>';
}
if ($description !== '') {
    // Featured tiers cap the description length, as the React page does.
    $limit = $featuredTier === 'enhanced' ? 1000 : ($featuredTier === 'basic' ? 500 : null);
    $shown = ($limit !== null && mb_strlen($description, 'UTF-8') > $limit) ? mb_substr($description, 0, $limit, 'UTF-8') . '…' : $description;
    $info .= '<div class="pt-4 border-t border-gray-100"><p class="text-gray-600 leading-relaxed text-sm sm:text-base">' . fas_e($shown) . '</p></div>';
}

// Featured tiers get a coloured border on this card, and the higher two a photo.
$infoCard = '<div class="' . $card . '">';
if ($featuredTier === 'premium') {
    $infoCard = '<div class="rounded-xl border bg-card text-card-foreground shadow-xl overflow-hidden" style="border:3px solid transparent;'
        . 'background-image:linear-gradient(to bottom, #fffbeb, #ffffff 40%, #fffbeb), linear-gradient(135deg, #f59e0b, #d97706, #b45309, #d97706, #f59e0b);'
        . 'background-origin:border-box;background-clip:padding-box, border-box">';
} elseif ($featuredTier !== null) {
    $infoCard = '<div class="rounded-xl border bg-card text-card-foreground shadow-xl" style="border:2px solid #d97706">';
}
$imageUrl = is_string($p['image_url'] ?? null) ? $p['image_url'] : '';
if (($featuredTier === 'enhanced' || $featuredTier === 'premium') && $imageUrl !== '') {
    $infoCard .= '<img src="' . fas_e($imageUrl) . '" alt="' . fas_e($name !== '' ? $name : 'Provider') . '" class="w-full '
        . ($featuredTier === 'premium' ? 'h-56' : 'h-48') . ' object-cover">';
}

$main = $infoCard . '<div class="p-4 sm:p-6 lg:p-8">'
    . '<h2 class="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Provider Information</h2>'
    . '<div class="space-y-4">' . $info . '</div></div></div>'
    . fas_tag_cards($services, FAS_SERVICE_INFO, 'service', 'Services Offered')
    . fas_tag_cards($insurances, FAS_INSURANCE_INFO, 'insurance', 'Insurance Accepted')
    . fas_tag_cards($scholarships, FAS_SCHOLARSHIP_INFO, 'scholarship', 'Scholarships & Funding Accepted');

$side = '';
if ($hasCoordinates) {
    $side .= '<div class="' . $card . ' overflow-hidden"><div class="h-[250px] sm:h-[300px] relative"><div class="h-full bg-gray-100"></div></div>'
        . '<div class="p-3 sm:p-4"><a href="' . fas_e($directionsHref) . '" target="_blank" rel="noopener noreferrer" class="w-full">'
        . '<span class="' . $buttonBase . ' text-primary-foreground shadow h-9 px-4 py-2 w-full bg-teal-600 hover:bg-teal-700">' . $iconGap . 'Get Directions</span></a></div></div>';
}
$actions = '';
if ($phone !== '') $actions .= '<a href="' . fas_e($telHref) . '" class="block"><span class="' . $outlineButton . '">' . $iconGap . 'Call Provider</span></a>';
if ($email !== '') $actions .= '<span class="' . $outlineButton . '">' . $iconGap . 'Copy Email</span>';
if ($website !== '') $actions .= '<a href="' . fas_e($websiteHref) . '" target="_blank" rel="noopener noreferrer" class="block"><span class="' . $outlineButton . '">' . $iconGap . 'Visit Website</span></a>';
$side .= '<div class="' . $card . '"><div class="p-4 sm:p-6"><h3 class="font-semibold text-gray-900 mb-3 sm:mb-4">Quick Actions</h3>'
    . '<div class="space-y-2 sm:space-y-3">' . $actions . '</div></div></div>';

if (count($services) > 0) {
    $similar = '';
    foreach (array_slice($services, 0, 3) as $s) {
        if (!isset(FAS_SERVICE_INFO[$s])) continue;
        $similar .= '<a href="/providers?service=' . fas_e(rawurlencode($s)) . '" class="block"><span class="' . $outlineButton . ' text-left">'
            . $iconGap . '<span class="truncate">More ' . fas_e(FAS_SERVICE_INFO[$s][0]) . ' providers</span></span></a>';
    }
    $side .= '<div class="' . $card . '"><div class="p-4 sm:p-6"><h3 class="font-semibold text-gray-900 mb-3 sm:mb-4">Find Similar Providers</h3>'
        . '<div class="space-y-2">' . $similar . '</div></div></div>';
}

$body = '<div class="min-h-screen bg-gradient-to-b from-teal-50 to-white pb-8 sm:pb-12">'
    . '<div class="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-8 sm:py-10 lg:py-12"><div class="max-w-5xl mx-auto px-4 sm:px-6">'
    . '<a href="/providers"><span class="' . $buttonBase . ' h-9 px-4 py-2 text-white hover:bg-white/20 mb-3 sm:mb-4 -ml-2 sm:ml-0 sm:text-base">' . $iconGap . 'Back to Find Providers</span></a>'
    . $headerBadges
    . '<h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 flex items-start sm:items-center gap-2 sm:gap-3"><span class="flex-1">' . fas_e($name) . '</span>' . $featuredBadge . $verifiedGap . '</h1>'
    . '<p class="text-teal-100 text-base sm:text-lg">' . fas_e($city) . ($county !== '' ? ', ' . fas_e($county) . ' County' : '') . ', ' . fas_e($state) . '</p>'
    . $ratingHtml
    . '</div></div>'
    . '<div class="max-w-5xl mx-auto px-4 sm:px-6 -mt-4 sm:-mt-6"><div class="grid lg:grid-cols-3 gap-4 sm:gap-6">'
    . '<div class="lg:col-span-2 space-y-4 sm:space-y-6">' . $main . '</div>'
    . '<div class="space-y-4 sm:space-y-6">' . $side . '</div>'
    . '</div></div></div>';

// The row the page was drawn from, so ProviderDetail can show it at once and then refetch.
$embedded = '<script type="application/json" id="fas-embedded-provider">' . $rowJson . '</script>';

$html = preg_replace_callback('#<title>.*?</title>#s', fn () => '<title>' . fas_e($title) . '</title>', $shell, 1);
// Drop the shell's generic copies of tags this page sets itself.
$html = preg_replace('#[ \t]*<meta (?:property="og:(?:title|type|url)"|name="twitter:(?:card|title)") [^>]*>\r?\n?#', '', $html);
$html = str_replace('</head>', '  ' . $head . "\n  </head>", $html);
$html = str_replace($rootMarker, '<div id="root">' . fas_page_frame($body) . '</div>' . "\n    " . $embedded, $html);
if (!is_string($html) || $html === '') {
    fas_send_shell($shell);
}
fas_send_shell($html, 200);
