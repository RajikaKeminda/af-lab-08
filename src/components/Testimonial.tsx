interface TestimonialProps {
  quote: string;
  name: string;
  photo: string;
  role?: string;
}

const Testimonial = ({ quote, name, photo, role }: TestimonialProps) => {
  return (
    <div className="testimonial">
      <img src={photo} alt={name} className="testimonial-photo" />
      <blockquote className="testimonial-quote">"{quote}"</blockquote>
      <p className="testimonial-name">{name}</p>
      {role && <p className="testimonial-role">{role}</p>}
    </div>
  );
};

export default Testimonial;
