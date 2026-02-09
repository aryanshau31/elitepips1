import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface CourseContent {
  title: string;
  subtitle: string;
  price: string;
  duration: string;
  features: string[];
}

interface HomeContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutPreview: string;
}

interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  message: string;
  date: string;
}

interface SiteContent {
  home: HomeContent;
  course: CourseContent;
  contactMessages: ContactMessage[];
}

interface ContentContextType {
  content: SiteContent;
  updateHome: (home: HomeContent) => void;
  updateCourse: (course: CourseContent) => void;
  addContactMessage: (msg: Omit<ContactMessage, 'id' | 'date'>) => void;
  deleteContactMessage: (id: string) => void;
}

const defaultContent: SiteContent = {
  home: {
    heroTitle: "Master Trading with Elite Pips Academy",
    heroSubtitle: "Lifetime access. Practical strategies. Real market skills.",
    aboutPreview: "Elite Pips Academy is Lucknow's premier trading education institute. We don't just teach theory — we build confident, skilled traders through hands-on market experience, proven strategies, and lifetime mentorship. Whether you're a complete beginner or looking to sharpen your edge, we've got you covered.",
  },
  course: {
    title: "Master Trading: All-in-One SMC + ICT Program",
    subtitle: "The only course you'll ever need to master the markets",
    price: "₹24,999",
    duration: "Lifetime Access",
    features: [
      "Complete Smart Money Concepts (SMC) Training",
      "ICT Strategy Mastery",
      "Live Market Sessions & Practical Examples",
      "Beginner to Advanced Roadmap",
      "Personal Mentorship & Support",
      "Lifetime Access to Course Material",
      "Community Access & Networking",
      "Certificate of Completion",
    ],
  },
  contactMessages: [],
};

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContent] = useState<SiteContent>(() => {
    const saved = localStorage.getItem('elitepips_content');
    return saved ? { ...defaultContent, ...JSON.parse(saved) } : defaultContent;
  });

  useEffect(() => {
    localStorage.setItem('elitepips_content', JSON.stringify(content));
  }, [content]);

  const updateHome = (home: HomeContent) => setContent(prev => ({ ...prev, home }));
  const updateCourse = (course: CourseContent) => setContent(prev => ({ ...prev, course }));
  
  const addContactMessage = (msg: Omit<ContactMessage, 'id' | 'date'>) => {
    const newMsg: ContactMessage = {
      ...msg,
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-IN'),
    };
    setContent(prev => ({ ...prev, contactMessages: [newMsg, ...prev.contactMessages] }));
  };

  const deleteContactMessage = (id: string) => {
    setContent(prev => ({
      ...prev,
      contactMessages: prev.contactMessages.filter(m => m.id !== id),
    }));
  };

  return (
    <ContentContext.Provider value={{ content, updateHome, updateCourse, addContactMessage, deleteContactMessage }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be inside ContentProvider');
  return ctx;
};
