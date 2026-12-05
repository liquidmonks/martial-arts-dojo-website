import { DojoClass, Instructor, NewsPost, Product, Seminar } from '../models';

export const SAMPLE_CLASSES: DojoClass[] = [
  { id: 1, title: 'Beginner Aikido', description: 'Ukemi (falling), basic footwork and the first core techniques.', day: 'Monday', startTime: '18:30', endTime: '19:30', level: 'Beginner', instructor: 'Sensei Hana Mori' },
  { id: 2, title: 'All-Levels Aikido', description: 'Technique study with partner practice and rotating attackers.', day: 'Wednesday', startTime: '19:00', endTime: '20:15', level: 'All levels', instructor: 'Sensei Daniel Okafor' },
  { id: 3, title: 'Weapons: Bokken & Jo', description: 'Wooden sword and staff basics, solo kata and paired practice.', day: 'Thursday', startTime: '18:30', endTime: '19:30', level: 'Intermediate', instructor: 'Sensei Hana Mori' },
  { id: 4, title: 'Kids Martial Arts (ages 7-12)', description: 'Focus, respect and movement games built around aikido basics.', day: 'Saturday', startTime: '09:30', endTime: '10:30', level: 'Kids', instructor: 'Coach Priya Raman' },
  { id: 5, title: 'Open Mat & Study Group', description: 'Self-directed practice. Ask questions, review techniques before testing.', day: 'Saturday', startTime: '11:00', endTime: '12:30', level: 'All levels', instructor: 'Senior student rotation' },
];

export const SAMPLE_INSTRUCTORS: Instructor[] = [
  { id: 1, name: 'Hana Mori', rank: '5th dan Aikido', bio: 'Head instructor and founder of Northside Budokan. Has trained for over 25 years and teaches with an emphasis on relaxed, connected movement.' },
  { id: 2, name: 'Daniel Okafor', rank: '4th dan Aikido', bio: 'Leads the evening all-levels class and the annual summer intensive. Former competitive judoka who brings a strong focus on grappling fundamentals.' },
  { id: 3, name: 'Priya Raman', rank: '2nd dan Aikido', bio: 'Runs the kids program. A schoolteacher by day, she keeps young students engaged with games that quietly build real technique.' },
];

export const SAMPLE_NEWS: NewsPost[] = [
  { id: 1, title: 'New beginner series starts in January', excerpt: 'Our next six-week introduction to aikido begins the first Monday of January. No experience or special gear needed.', date: '2026-12-01' },
  { id: 2, title: 'Winter promotion testing results', excerpt: 'Congratulations to eleven students who tested for new kyu ranks. Thank you to everyone who came to support them.', date: '2026-11-18' },
  { id: 3, title: 'Dojo cleaning day and potluck', excerpt: 'Bring a sponge and a dish to share. We deep-clean the mats, then eat together.', date: '2026-11-02' },
];

export const SAMPLE_SEMINARS: Seminar[] = [
  { id: 1, title: 'Winter Intensive: Foundations of Irimi', description: 'A full day exploring entering movements, with partner drills and open questions.', date: '2027-01-23', location: 'Northside Budokan main dojo', guestInstructor: 'Sensei Hana Mori', fee: '$45' },
  { id: 2, title: 'Weapons Weekend: Bokken & Jo', description: 'Two days of sword and staff, from solo suburi through paired kumitachi.', date: '2027-03-13', location: 'Northside Budokan main dojo', guestInstructor: 'Guest: Sensei Marcus Ellery', fee: '$80' },
  { id: 3, title: 'Kids & Family Aikido Day', description: 'Parents and children train together. Perfect for families curious about the dojo.', date: '2027-04-17', location: 'Community Center gym', guestInstructor: 'Coach Priya Raman', fee: 'Free' },
];

export const SAMPLE_PRODUCTS: Product[] = [
  { id: 1, name: 'Heavyweight Gi (white)', description: 'Double-weave cotton uniform that holds up to years of practice.', price: 79, category: 'Uniforms' },
  { id: 2, name: 'Hakama (indigo)', description: 'Traditional pleated trousers worn by dan ranks and, optionally, kyu students.', price: 65, category: 'Uniforms' },
  { id: 3, name: 'Oak Bokken', description: 'Full-size red oak training sword with a rounded tsuba.', price: 38, category: 'Weapons' },
  { id: 4, name: 'Jo Staff (50 in)', description: 'Hardwood staff, hand-finished and sealed.', price: 32, category: 'Weapons' },
  { id: 5, name: 'Dojo Training Bag', description: 'Canvas duffel with ventilated shoe pocket and weapons sleeve.', price: 45, category: 'Gear' },
  { id: 6, name: 'Dojo T-Shirt', description: 'Soft cotton tee with the Northside Budokan crest.', price: 22, category: 'Apparel' },
];
