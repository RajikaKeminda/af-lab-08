interface BannerProps {
  title: string;
  subtitle: string;
  ctaText: string;
  bgColor?: string;
}

const Banner = ({ title, subtitle, ctaText, bgColor = '#6366f1' }: BannerProps) => {
  return (
    <div className="banner" style={{ backgroundColor: bgColor }}>
      <div className="banner-content">
        <h2 className="banner-title">{title}</h2>
        <p className="banner-subtitle">{subtitle}</p>
        <button className="banner-cta">{ctaText}</button>
      </div>
    </div>
  );
};

export default Banner;
