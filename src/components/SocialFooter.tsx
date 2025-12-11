import React from 'react';

interface SocialLink {
  link: string;
  logo: string;
  name: string;
}

interface SocialFooterProps {
  title: string;
  socialLinks: SocialLink[];
}

const SocialFooter: React.FC<SocialFooterProps> = ({ title, socialLinks }) => {
  return (
    <footer className="mt-12 w-full text-center mb-12">
      <span className="block text-xl font-semibold mb-4 text-red-100 animate-bounce">{title}</span>
      <div className="flex justify-center gap-6">
        {socialLinks.map((social, index) => (
          <a
            key={index}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transform transition-all duration-300 hover:scale-110 animate-bounce"
          >
            <img
              className="w-8 h-8 object-contain sm:w-10 md:w-12 lg:w-16 xl:w-20"
              src={social.logo}
              alt={social.name}
            />
          </a>
        ))}
      </div>
    </footer>
  );
};

export default SocialFooter;
