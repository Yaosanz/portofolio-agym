import { Column } from '@/once-ui/components/Column'
import { Flex } from '@/once-ui/components/Flex'
import { Heading } from '@/once-ui/components/Heading'
import { Mailchimp } from '@/components/Mailchimp'
import { Posts } from '@/components/blog/Posts'
import { siteUrl } from '@/app/resources/portfolio'
import { blog, person, newsletter } from '@/app/resources/content'
import getMediumPosts from '../../actions/medium_post'

export type MediumPost = {
  title: string
  link: string
  content: string
  date: string
  thumbnail: string
  slug: string
}

export async function generateMetadata() {
  const title = blog.title
  const description = blog.description
  const ogImage = `${siteUrl}/og?title=${encodeURIComponent(title)}`

  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: '/blog' },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `${siteUrl}/blog`,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function Blog() {
  const posts = await getMediumPosts()

  return (
    <Column as='main' maxWidth='s'>
      <script
        type='application/ld+json'
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Blog',
            headline: blog.title,
            description: blog.description,
            url: `${siteUrl}/blog`,
            image: `${siteUrl}/og?title=${encodeURIComponent(blog.title)}`,
            author: {
              '@type': 'Person',
              name: person.name,
              image: {
                '@type': 'ImageObject',
                url: `${siteUrl}${person.avatar}`,
              },
            },
          }),
        }}
      />
      <Heading marginBottom='l' variant='display-strong-s'>
        {blog.title}
      </Heading>
      <Column fillWidth flex={1}>
        <Posts posts={posts} range={[1, 3]} thumbnail />
        <Posts posts={posts} range={[4]} columns='2' />
      </Column>
      {newsletter.display && <Mailchimp newsletter={newsletter} />}
    </Column>
  )
}
