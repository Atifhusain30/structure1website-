import { Star } from 'lucide-react';
import { testimonials } from '@/content/testimonials';

export default function Testimonials() {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {testimonials.map(({ author, quote, rating }) => (
        <li key={author} className="border border-gray-200 bg-offwhite p-6 sm:p-8">
          <figure>
            <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
              {Array.from({ length: rating }, (_, index) => (
                <Star key={index} className="h-3.5 w-3.5 fill-black text-black" aria-hidden />
              ))}
            </div>
            <blockquote className="mt-4 font-display text-[1.25rem] leading-snug tracking-[-0.01em]">{quote}</blockquote>
            <figcaption className="mt-4 text-small font-medium">{author}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
