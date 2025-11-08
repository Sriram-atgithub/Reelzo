
export enum UserType {
    Client = 'client',
    Provider = 'provider',
    Admin = 'admin'
}

export enum ServiceType {
    EventPhoto = 'event_photo',
    EventVideo = 'event_video',
    SocialMedia = 'social_media',
    ReelsShorts = 'reels_shorts',
    ScriptWriting = 'script_writing',
    FullVideos = 'full_videos'
}

export interface User {
    id: string;
    userType: UserType;
    email: string;
    fullName: string;
    profilePhoto: string;
    location: {
        city: string;
        locality: string;
    };
}

export interface PortfolioItem {
    type: 'image' | 'video';
    url: string;
    thumbnail: string;
    title: string;
    description: string;
    category: string;
}

export interface Review {
    id: string;
    reviewerName: string;
    reviewerPhoto: string;
    rating: number;
    review: string;
    createdAt: Date;
}

export interface ProviderProfile {
    id: string;
    userId: string;
    businessName: string;
    tagline: string;
    bio: string;
    coverPhoto: string;
    yearsOfExperience: number;
    services: {
        serviceType: ServiceType;
        startingPrice: number;
    }[];
    equipment: string[];
    serviceAreas: string[];
    portfolio: PortfolioItem[];
    ratings: {
        average: number;
        count: number;
    };
    reviews: Review[];
    featured: boolean;
    user: User;
}
