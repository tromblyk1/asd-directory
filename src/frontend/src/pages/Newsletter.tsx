import { Helmet } from 'react-helmet-async';
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import NewsletterSignup from "@/components/NewsletterSignup";

interface NewsletterIssue {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  created_at: string;
}

export default function Newsletter() {
  const { data: issues = [], isLoading } = useQuery<NewsletterIssue[]>({
    queryKey: ['newsletter-issues'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('id, title, slug, excerpt, created_at')
        .eq('published', true)
        .eq('category', 'newsletter')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });

  return (
    <>
      <Helmet>
        <title>FLASpoint Newsletter Archive | Florida Autism Services</title>
        <meta name="description" content="Past issues of FLASpoint, the free newsletter from Florida Autism Services with Florida autism news, deadlines, and resources every two weeks." />
        <link rel="canonical" href="https://floridaautismservices.com/newsletter" />
        <meta property="og:title" content="FLASpoint Newsletter Archive" />
        <meta property="og:description" content="Past issues of FLASpoint, the free newsletter with Florida autism news, deadlines, and resources every two weeks." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://floridaautismservices.com/newsletter" />
        <meta property="og:site_name" content="Florida Autism Services Directory" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="FLASpoint Newsletter Archive | Florida Autism Services" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "FLASpoint Newsletter Archive",
            "description": "Past issues of FLASpoint, the free newsletter from Florida Autism Services",
            "url": "https://floridaautismservices.com/newsletter",
            "isPartOf": { "@type": "WebSite", "name": "Florida Autism Services Directory", "url": "https://floridaautismservices.com" }
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white pb-12">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-8 sm:py-10 lg:py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-xl flex items-center justify-center">
                <Mail className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">FLASpoint Newsletter</h1>
                <p className="text-base sm:text-lg lg:text-xl text-teal-50">
                  Florida autism news, deadlines, and resources. Free, every two weeks.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          {/* Signup */}
          <div className="mb-8">
            <NewsletterSignup variant="hero" />
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Past issues</h2>

          {isLoading ? (
            <div className="text-center py-8 sm:py-10 lg:py-12">
              <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-teal-600 mx-auto" />
            </div>
          ) : issues.length === 0 ? (
            <Card className="border-none shadow-lg">
              <CardContent className="py-8 sm:py-10 lg:py-12 text-center">
                <Mail className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No issues yet. Check back soon.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {issues.map((issue) => (
                <Link key={issue.id} to={`/newsletter/${issue.slug}`} className="block group">
                  <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <time dateTime={issue.created_at}>
                          {format(new Date(issue.created_at), 'MMMM d, yyyy')}
                        </time>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">
                        {issue.title}
                      </h3>
                      {issue.excerpt && (
                        <p className="text-gray-600 text-sm sm:text-base">{issue.excerpt}</p>
                      )}
                      <span className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-teal-700">
                        Read this issue
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
