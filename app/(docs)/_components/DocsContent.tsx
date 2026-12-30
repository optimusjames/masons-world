import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import CodeBlock from './CodeBlock'
import { demos } from './demos'
import styles from '../docs.module.css'

interface DocsContentProps {
  content: string
}

const components = {
  pre: ({ children }: { children: React.ReactNode }) => {
    return <>{children}</>
  },
  code: ({ className, children, ...props }: { className?: string; children?: React.ReactNode; [key: string]: unknown }) => {
    // A ```demo block names a live component instead of showing code.
    if (className === 'language-demo') {
      const Demo = demos[String(children).trim()]
      return Demo ? <Demo /> : null
    }
    const isBlock = typeof children === 'string' && children.includes('\n')
    if (isBlock || className) {
      return <CodeBlock className={className}>{String(children)}</CodeBlock>
    }
    return <code className={className} {...props}>{children}</code>
  },
}

export default function DocsContent({ content }: DocsContentProps) {
  return (
    <div className={styles.prose}>
      <MDXRemote
        source={content}
        options={{
          mdxOptions: {
            format: 'md',
            remarkPlugins: [remarkGfm],
            rehypePlugins: [rehypeSlug],
          },
        }}
        components={components}
      />
    </div>
  )
}
