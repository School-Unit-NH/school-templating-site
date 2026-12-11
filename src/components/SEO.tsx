import { useEffect } from 'react';

interface SEOProps {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string;
    url?: string;
    type?: string;
}

const SEO = ({
    title,
    description,
    keywords,
    image,
    url,
    type = 'website'
}: SEOProps) => {
    useEffect(() => {
        // Update Document Title
        const baseTitle = 'Wireframe Studio';
        if (title) {
            document.title = `${title} | ${baseTitle}`;
        }

        // Helper to update meta tags
        const updateMetaTag = (selector: string, content: string | undefined) => {
            if (!content) return;
            const element = document.querySelector(selector);
            if (element) {
                element.setAttribute('content', content);
            }
        };

        // Update Standard Meta Tags
        updateMetaTag('meta[name="description"]', description);
        updateMetaTag('meta[name="keywords"]', keywords);

        // Update Open Graph Tags
        updateMetaTag('meta[property="og:title"]', title ? `${title} | ${baseTitle}` : undefined);
        updateMetaTag('meta[property="og:description"]', description);
        updateMetaTag('meta[property="og:image"]', image);
        updateMetaTag('meta[property="og:url"]', url);
        updateMetaTag('meta[property="og:type"]', type);

        // Update Twitter Tags
        updateMetaTag('meta[name="twitter:title"]', title ? `${title} | ${baseTitle}` : undefined);
        updateMetaTag('meta[name="twitter:description"]', description);
        updateMetaTag('meta[name="twitter:image"]', image);

        // No cleanup needed as we want these to persist until next SEO component update
    }, [title, description, keywords, image, url, type]);

    return null; // This component doesn't render anything
};

export default SEO;
