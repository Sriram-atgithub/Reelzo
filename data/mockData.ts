
import { ProviderProfile, UserType, ServiceType } from '../types';

export const providers: ProviderProfile[] = [
    {
        id: '1',
        userId: 'user-1',
        businessName: "Pixel Perfect Studios",
        tagline: "Capturing moments, creating memories.",
        bio: "With over 10 years of experience in wedding and event photography, we bring a creative and personal touch to every project. Our team is dedicated to capturing the essence of your special day with stunning visuals and a professional attitude. We specialize in candid moments and cinematic storytelling.",
        coverPhoto: "https://picsum.photos/1200/400?random=1",
        yearsOfExperience: 10,
        services: [
            { serviceType: ServiceType.EventPhoto, startingPrice: 25000 },
            { serviceType: ServiceType.EventVideo, startingPrice: 40000 }
        ],
        equipment: ["Sony A7III", "Canon R5", "DJI Ronin-S", "Aputure 120D II"],
        serviceAreas: ["T. Nagar", "Adyar", "Anna Nagar"],
        portfolio: [
            { type: 'image', url: 'https://picsum.photos/800/600?random=11', thumbnail: 'https://picsum.photos/400/300?random=11', title: 'Sunset Wedding', description: 'A beautiful beach wedding ceremony.', category: 'Weddings' },
            { type: 'image', url: 'https://picsum.photos/800/600?random=12', thumbnail: 'https://picsum.photos/400/300?random=12', title: 'Corporate Gala', description: 'Capturing the energy of a corporate event.', category: 'Corporate' },
            { type: 'video', url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail: 'https://picsum.photos/400/300?random=13', title: 'Wedding Highlight Reel', description: 'A cinematic highlight reel.', category: 'Weddings' },
        ],
        ratings: { average: 4.8, count: 125 },
        reviews: [
            { id: 'r1', reviewerName: 'Priya S.', reviewerPhoto: 'https://picsum.photos/100/100?random=91', rating: 5, review: 'Absolutely stunning work! They captured our wedding day perfectly. Highly recommend!', createdAt: new Date('2023-10-15') },
            { id: 'r2', reviewerName: 'Rohan K.', reviewerPhoto: 'https://picsum.photos/100/100?random=92', rating: 4, review: 'Very professional team and the final photos were great. A bit of a delay in delivery but worth the wait.', createdAt: new Date('2023-09-20') },
        ],
        featured: true,
        user: {
            id: 'user-1',
            userType: UserType.Provider,
            email: 'contact@pixelperfect.com',
            fullName: 'Anand Kumar',
            profilePhoto: 'https://picsum.photos/200/200?random=1',
            location: { city: 'Chennai', locality: 'T. Nagar' }
        }
    },
    {
        id: '2',
        userId: 'user-2',
        businessName: "ReelMakers Inc.",
        tagline: "Viral content for your brand.",
        bio: "We are a team of young, dynamic creators specializing in short-form video content for social media. From Instagram Reels to YouTube Shorts, we know what it takes to make your content pop and engage your audience. Let's create something amazing together!",
        coverPhoto: "https://picsum.photos/1200/400?random=2",
        yearsOfExperience: 3,
        services: [
            { serviceType: ServiceType.ReelsShorts, startingPrice: 5000 },
            { serviceType: ServiceType.SocialMedia, startingPrice: 15000 },
            { serviceType: ServiceType.ScriptWriting, startingPrice: 2000 }
        ],
        equipment: ["iPhone 14 Pro", "DJI OM 5", "Rode Wireless Go II", "Godox SL60W"],
        serviceAreas: ["Velachery", "Adyar", "Guindy"],
        portfolio: [
            { type: 'video', url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail: 'https://picsum.photos/400/300?random=21', title: 'Fashion Brand Reel', description: 'A fast-paced reel for a new clothing line.', category: 'Fashion' },
            { type: 'video', url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail: 'https://picsum.photos/400/300?random=22', title: 'Food Cafe Promo', description: 'Mouth-watering shots of cafe delicacies.', category: 'Food & Beverage' },
        ],
        ratings: { average: 4.9, count: 88 },
        reviews: [
            { id: 'r3', reviewerName: 'Cafe Madras', reviewerPhoto: 'https://picsum.photos/100/100?random=93', rating: 5, review: 'Our engagement on Instagram has skyrocketed since we started working with ReelMakers. They are amazing!', createdAt: new Date('2023-11-01') },
        ],
        featured: false,
        user: {
            id: 'user-2',
            userType: UserType.Provider,
            email: 'hello@reelmakers.in',
            fullName: 'Sunita Menon',
            profilePhoto: 'https://picsum.photos/200/200?random=2',
            location: { city: 'Chennai', locality: 'Velachery' }
        }
    },
    {
        id: '3',
        userId: 'user-3',
        businessName: "CineVision Productions",
        tagline: "Bringing stories to life.",
        bio: "We are a full-service video production house. From corporate films to documentaries and promotional videos, we handle everything from script to screen. Our passion is storytelling and we use the latest technology to create visually compelling narratives.",
        coverPhoto: "https://picsum.photos/1200/400?random=3",
        yearsOfExperience: 8,
        services: [
            { serviceType: ServiceType.FullVideos, startingPrice: 75000 },
            { serviceType: ServiceType.ScriptWriting, startingPrice: 10000 }
        ],
        equipment: ["Blackmagic Pocket Cinema 6K", "Sigma Cine Lenses", "Sennheiser MKH 416", "ARRI SkyPanel"],
        serviceAreas: ["Anna Nagar", "Nungambakkam", "Mylapore"],
        portfolio: [
            { type: 'video', url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail: 'https://picsum.photos/400/300?random=31', title: 'Brand Documentary', description: 'A short film about a local artisan brand.', category: 'Documentary' },
            { type: 'image', url: 'https://picsum.photos/800/600?random=32', thumbnail: 'https://picsum.photos/400/300?random=32', title: 'Behind the Scenes', description: 'Our crew in action during a shoot.', category: 'BTS' },
        ],
        ratings: { average: 4.7, count: 45 },
        reviews: [
             { id: 'r4', reviewerName: 'TechSolutions Ltd.', reviewerPhoto: 'https://picsum.photos/100/100?random=94', rating: 5, review: 'Professional, creative, and delivered an exceptional corporate video for us. Will work with them again.', createdAt: new Date('2023-08-10') }
        ],
        featured: false,
        user: {
            id: 'user-3',
            userType: UserType.Provider,
            email: 'info@cinevision.com',
            fullName: 'Rajesh Verma',
            profilePhoto: 'https://picsum.photos/200/200?random=3',
            location: { city: 'Chennai', locality: 'Anna Nagar' }
        }
    },
    {
        id: '4',
        userId: 'user-4',
        businessName: "SocialSphere Managers",
        tagline: "Your complete social media partner.",
        bio: "We manage social media accounts for businesses, providing end-to-end solutions from content strategy and creation to posting and community management. We focus on building a strong online presence that drives results.",
        coverPhoto: "https://picsum.photos/1200/400?random=4",
        yearsOfExperience: 5,
        services: [
            { serviceType: ServiceType.SocialMedia, startingPrice: 20000 },
            { serviceType: ServiceType.ReelsShorts, startingPrice: 8000 }
        ],
        equipment: ["Canva Pro", "Adobe Creative Suite", "Later", "Sprout Social"],
        serviceAreas: ["T. Nagar", "Adyar", "Velachery", "Anna Nagar"],
        portfolio: [
            { type: 'image', url: 'https://picsum.photos/800/600?random=41', thumbnail: 'https://picsum.photos/400/300?random=41', title: 'Content Calendar', description: 'Example of a monthly content plan.', category: 'Strategy' },
        ],
        ratings: { average: 4.8, count: 62 },
        reviews: [],
        featured: true,
        user: {
            id: 'user-4',
            userType: UserType.Provider,
            email: 'grow@socialsphere.com',
            fullName: 'Meera Desai',
            profilePhoto: 'https://picsum.photos/200/200?random=4',
            location: { city: 'Chennai', locality: 'Adyar' }
        }
    }
];

export const getProviderById = (id: string) => providers.find(p => p.id === id);
