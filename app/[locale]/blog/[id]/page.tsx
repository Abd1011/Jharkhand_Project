import { notFound } from 'next/navigation'
import { unstable_setRequestLocale } from 'next-intl/server'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { Calendar, User, Clock, ArrowLeft, Heart, Share2, Tag, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { blogPosts } from '@/lib/data/blog'

// Helper function to format dates consistently
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// This would typically come from a database or API


interface BlogPageProps {
  params: {
    id: string
    locale: string
  }
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ id: String(post.id) }))
}

// Unknown ids return a static 404 from the CDN instead of calling a function
export const dynamicParams = false

export default function BlogPage({ params }: BlogPageProps) {
  unstable_setRequestLocale(params.locale)

  const post = blogPosts.find(p => p.id === parseInt(params.id))

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Back Button */}
        <div className="absolute top-6 left-6">
          <Link href="/blog">
            <Button variant="outline" className="bg-white/90 backdrop-blur-sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 text-white">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-primary-500 px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{post.readTime}</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {post.title}
            </h1>
            
            <p className="text-xl text-neutral-200 max-w-2xl">
              {post.excerpt}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Article Content */}
          <div className="lg:col-span-3">
            <article className="card p-8 md:p-12">
              {/* Author Info */}
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-neutral-200">
                <img
                  src={post.authorImage}
                  alt={post.author}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <div className="font-semibold text-neutral-900">{post.author}</div>
                  <div className="flex items-center gap-4 text-sm text-neutral-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(post.publishDate)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Article Content */}
              <div className="prose prose-lg max-w-none">
                {post.content.split('\n\n').map((paragraph, index) => {
                  if (paragraph.startsWith('## ')) {
                    return (
                      <h2 key={index} className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
                        {paragraph.replace('## ', '')}
                      </h2>
                    )
                  } else if (paragraph.startsWith('### ')) {
                    return (
                      <h3 key={index} className="text-xl font-semibold text-neutral-900 mt-6 mb-3">
                        {paragraph.replace('### ', '')}
                      </h3>
                    )
                  } else if (paragraph.startsWith('- ')) {
                    return (
                      <ul key={index} className="list-disc list-inside space-y-2 my-4">
                        {paragraph.split('\n').filter(item => item.startsWith('- ')).map((item, itemIndex) => (
                          <li key={itemIndex} className="text-neutral-700">
                            {item.replace('- ', '')}
                          </li>
                        ))}
                      </ul>
                    )
                  } else if (paragraph.startsWith('1. ')) {
                    return (
                      <ol key={index} className="list-decimal list-inside space-y-2 my-4">
                        {paragraph.split('\n').filter(item => /^\d+\. /.test(item)).map((item, itemIndex) => (
                          <li key={itemIndex} className="text-neutral-700">
                            {item.replace(/^\d+\. /, '')}
                          </li>
                        ))}
                      </ol>
                    )
                  } else if (paragraph.trim()) {
                    return (
                      <p key={index} className="text-neutral-700 leading-relaxed mb-6">
                        {paragraph}
                      </p>
                    )
                  }
                  return null
                })}
              </div>

              {/* Tags */}
              <div className="mt-8 pt-8 border-t border-neutral-200">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm flex items-center gap-1"
                    >
                      <Tag className="h-3 w-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between mt-8 pt-8 border-t border-neutral-200">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 text-neutral-600 hover:text-red-500 transition-colors">
                    <Heart className="h-5 w-5" />
                    <span>{post.likes} likes</span>
                  </button>
                  <button className="flex items-center gap-2 text-neutral-600 hover:text-primary-600 transition-colors">
                    <Share2 className="h-5 w-5" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Related Posts */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Related Posts</h3>
              <div className="space-y-4">
                {blogPosts.filter(p => p.id !== post.id).slice(0, 3).map((relatedPost) => (
                  <Link key={relatedPost.id} href={`/blog/${relatedPost.id}`} className="block group">
                    <div className="flex gap-3">
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-neutral-500 mt-1">
                          <span>{formatDate(relatedPost.publishDate)}</span>
                          <span>•</span>
                          <span>{relatedPost.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="card p-6 bg-primary-50">
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Stay Updated</h3>
              <p className="text-neutral-600 mb-4">
                Get the latest travel tips and destination guides delivered to your inbox.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <Button className="w-full">
                  Subscribe
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
