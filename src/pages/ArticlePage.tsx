import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Share2, Bookmark, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const ARTICLES: Record<string, { title: string; category: string; content: string; readTime: string; image: string }> = {
    '1': {
        title: 'Nutrition Tips for Third Trimester',
        category: 'Health',
        readTime: '5 min read',
        image: 'bg-green-100', // Placeholder for actual image
        content: `
            <p>Entering your third trimester is an exciting milestone! As your baby continues to grow, your nutritional needs evolve. Here are some key tips to keep you and your baby healthy.</p>
            <h3>1. Prioritize Iron-Rich Foods</h3>
            <p>Your blood volume increases significantly during pregnancy. Leafy greens, lean meats, and fortified cereals are excellent sources of iron to prevent anemia.</p>
            <h3>2. Healthy Fats for Brain Development</h3>
            <p>Omega-3 fatty acids, found in fatty fish like salmon and walnuts, are crucial for your baby's brain development.</p>
            <h3>3. Stay Hydrated</h3>
            <p>Drinking plenty of water helps maintain amniotic fluid levels and can reduce swelling and constipation.</p>
        `
    },
    '2': {
        title: 'Understanding Labor Signs',
        category: 'Education',
        readTime: '8 min read',
        image: 'bg-orange-100',
        content: `
            <p>Knowing when labor is starting can reduce anxiety. While every experience is unique, here are common signs to watch for.</p>
            <h3>Contractions</h3>
            <p>True labor contractions become regular, stronger, and closer together over time. They don't stop with movement or position changes.</p>
            <h3>Water Breaking</h3>
            <p>Only about 15% of women experience their water breaking before labor begins. If it does, contact your provider.</p>
        `
    },
    '3': {
        title: 'Hospital Bag Checklist',
        category: 'Planning',
        readTime: '10 min read',
        image: 'bg-purple-100',
        content: `
            <p>Pack your bag by week 36 so you're ready to go! Here's a checklist of essentials for you, your partner, and the baby.</p>
            <ul>
               <li>Photo ID and Insurance Card</li>
               <li>Comfortable clothing and robe</li>
               <li>Toiletries and lip balm</li>
               <li>Phone charger with long cord</li>
               <li>Going-home outfit for baby</li>
            </ul>
        `
    }
};

export const ArticlePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const article = id ? ARTICLES[id] : null;

    if (!article) {
        return (
            <div className="p-8 text-center">
                <p>Article not found.</p>
                <button onClick={() => navigate(-1)} className="text-blue-600 mt-4">Go Back</button>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-white pb-20"
        >
            {/* Header Image Area */}
            <div className={`h-64 w-full ${article.image} relative`}>
                <div className="absolute top-4 left-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 bg-white/20 backdrop-blur-md rounded-full text-slate-800 hover:bg-white/40 transition-colors"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Content Container */}
            <div className="max-w-xl mx-auto px-6 -mt-10 relative z-10">
                <div className="bg-white rounded-t-3xl p-6 shadow-sm min-h-screen">
                    <div className="flex items-center justify-between mb-4">
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wide">
                            {article.category}
                        </span>
                        <div className="flex gap-4 text-slate-400">
                            <Share2 className="w-5 h-5 cursor-pointer hover:text-blue-600" />
                            <Bookmark className="w-5 h-5 cursor-pointer hover:text-blue-600" />
                        </div>
                    </div>

                    <h1 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">
                        {article.title}
                    </h1>

                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-8">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                    </div>

                    <div
                        className="prose prose-slate prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-li:text-slate-600"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />
                </div>
            </div>
        </motion.div>
    );
};
