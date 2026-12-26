import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    quote: "I worked with Kevin during a period of change in my career, and it was one of the best investments I've made in myself.\n\nKevin asks the questions that help you identify your strengths and bring your own value into sharp focus. He never tells you what to think but creates the space for you to get that clarity on the impact you've had, how to talk about it, and especially what you want next. That made a real difference when I made a recent move to Senior Manager.\n\nWith 25+ years in global tech, Kevin understands the pressures of leading in that world. He's warm, direct, and genuinely invested as a partner in your success. I'd recommend him to any manager who wants to lead with more clarity and confidence in the future you want to create.",
    author: "Jim Quill",
    role: "Senior Manager, Software Engineering"
  },
  {
    quote: "Kevin is an exceptional leadership coach! Returning to work with him for a second time was an easy decision. I came to Kevin with a lot of uncertainty and doubt about my future career, and together we worked on creating a sense of purpose and direction. Kevin led each of our sessions with an open mind, a listening ear and thoughtful questions that helped me challenge my assumptions about myself.\n\nWhat stands out for me about Kevin is the relationship he fosters. He is there every step of the way, proactively following up in between sessions and providing the perfect balance of support and empowerment. Kevin was truly invested in my continued growth and I can't thank him enough!",
    author: "Jake Sweeney",
    role: "Software Engineering Manager"
  },
  {
    quote: "I recently had the privilege of working with Kevin, and as an executive coach, Kevin's guidance helped me not only refine my leadership skills but also gain more confidence in my decision-making. Kevin is genuinely invested in a person's success and brings a perfect blend of empathy, wisdom, and strategy to every conversation. I'm grateful to Kevin for his support and highly recommend him to anyone looking to take their career to the next level.",
    author: "Colin Murphy",
    role: "Vice President, Software Engineering"
  },
  {
    quote: "I highly recommend Kevin for his remarkable ability to drive leadership growth through insightful guidance and strategic advice. Kevin's tailored coaching approach has significantly enhanced my leadership skills and overall effectiveness.",
    author: "Sameer Girn",
    role: "Director, Software Engineering"
  },
  {
    quote: "Working with Kevin has been transformative — I've gotta say, it really hit home for me when he asked that one simple question about what I truly value as a leader. Rather than handing me answers, he helped me find them myself, step by step.\n\nI was standing at a major crossroads in my career and frankly, a bit lost. Kevin's coaching gave me the clarity, confidence, and motivation I needed to pick a direction and start moving. It wasn't magic — it was thoughtful, tough questions and practical next steps.",
    author: "Jack Chen",
    role: "Director, Software Engineering"
  },
  {
    quote: "Kevin is a natural coach, and I would highly recommend working with him. He is a great listener, empathetic, a strong communicator, always engaged, and provided me with some great feedback and learnings.",
    author: "David McGuinness",
    role: "Director, Software Engineering"
  },
  {
    quote: "Kevin has an outstanding talent in fostering growth and transformation. A perceptive listener and seasoned expert in leadership development, he quickly grasps complex situational dynamics and tailors his guidance accordingly.",
    author: "Derek Johnson",
    role: "Senior Vice President"
  },
  {
    quote: "When I was working through a career change and struggling to gain traction, working with Kevin gave me clarity and support to take the necessary steps. He asked thoughtful questions and used processes that helped me understand what was holding me back and the steps to move forward. I’d gladly recommend Kevin to anyone looking for a coach who brings insight, presence, and a genuinely supportive approach.",
    author: "Andrea O'Callaghan",
    role: "Small Business Owner"
  },
  {
    quote: "When I started working with Kevin, everything in the business ran through me. Every decision, every difficult conversation, every task that felt quicker to do myself. Several months later, the business has a new structure with defined functions and managers, a trusted colleague now carries half of the sales load I used to carry alone, and I've made and followed through on the hardest people decision I've had to make as an owner.\n\nKevin's coaching goes deeper than business structure, he helped me understand the patterns underneath why I was holding everything, and gave me practical ways to change them. He challenges you directly but you always know he's on your side.\n\nIf you're a business owner whose company can't run without you, I'd strongly recommend working with him.",
    author: "John Sherry",
    role: "Director & Owner"
  }
];

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6 text-foreground">
            What Leaders Say
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-start">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="bg-background p-8 md:p-10 rounded-sm shadow-lg flex flex-col">
                <div className="text-base md:text-lg text-foreground leading-relaxed mb-6 italic space-y-4">
                  {testimonial.quote.split('\n\n').map((para, i, arr) => (
                    <p key={i}>
                      {i === 0 && '"'}{para}{i === arr.length - 1 && '"'}
                    </p>
                  ))}
                </div>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
