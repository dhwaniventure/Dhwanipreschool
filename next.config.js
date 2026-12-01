/** @type {import('next').NextConfig} */

const nextConfig = {
    images: {
        remotePatterns: [
            {
                hostname: "avatars.githubusercontent.com",
                protocol: "https",
            },
            {
                hostname: "lh3.googleusercontent.com",
                protocol: "https",
            },
            {
                hostname: "scontent-lhr6-2.cdninstagram.com",
                protocol: "https",
            },
            {
                protocol: "https",
                hostname: "**.cdninstagram.com",
            },
            {
                protocol: "https",
                hostname: "unsplash.com",
            },
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
            {
                protocol: "https",
                hostname: "jwybnvsiiwfhqolmgtgi.supabase.co",
            },
            {
                protocol: "https",
                hostname: "gist.github.com",
            },
            {
                protocol: "https",
                hostname: "www.facebook.com",
            },
            {
                protocol: "https",
                hostname: "connect.facebook.net",
            },
            {
                protocol: "https",
                hostname: "graph.facebook.com",
            },
            {
                protocol: "https",
                hostname: "**.facebook.com",
            },
            {
                protocol: "https",
                hostname: "**.fbcdn.net",
            },
        ],
    },
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin",
                    },
                    {
                        key: "Content-Security-Policy",
                        value: [
                            "default-src 'self' https: http: data: blob: 'unsafe-inline' 'unsafe-eval'",
                            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://connect.facebook.net https://www.facebook.com https://*.facebook.com https://*.facebook.net https:",
                            "connect-src 'self' https://www.facebook.com https://connect.facebook.net https://graph.facebook.com https://*.facebook.com https://*.facebook.net https: ws: wss:",
                            "img-src 'self' data: blob: https://www.facebook.com https://connect.facebook.net https://*.facebook.com https://*.fbcdn.net https:",
                            "frame-src 'self' https://www.facebook.com https://business.facebook.com https://*.facebook.com https:",
                            "frame-ancestors 'self' https://www.facebook.com https://business.facebook.com https://*.facebook.com https://*.instagram.com",
                        ].join("; "),
                    },
                ],
            },
        ];
    },
};

module.exports = nextConfig;
