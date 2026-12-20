import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { PostContent, PostMain } from '../components/Post';
import ShortcutHome from '../components/ShortcutHome';
import { Wrapper } from '../components/Wrapper';
import { getPersonJsonLd } from '../lib/json-ld';

export const metadata = {
  title: 'Mrudhulraj Natarajan',
  description:
    'Systems & AI Engineer building distributed infrastructure, database internals, and low-latency LLM inference systems.',
  openGraph: {
    title: 'Mrudhulraj Natarajan',
    description:
      'Systems & AI Engineer building distributed infrastructure, database internals, and low-latency LLM inference systems.',
    images: ['/static/images/avatar.jpg']
  }
};

export default function Index() {
  const title = 'Mrudhulraj Natarajan';
  const description =
    'Systems & AI Engineer — building distributed systems, database internals, and low-latency LLM infrastructure.';

  return (
    <Wrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPersonJsonLd())
        }}
        key="person-jsonld"
      />
      <Navbar />
      <PostMain className="mx-auto flex items-start md:w-200">
        <PostContent className="mb-5 p-0!">
          <div className="mx-5 mt-56 flex w-full max-w-190 flex-col items-start md:mt-64">
            <h1>{title}</h1>
            <p className="mt-0">
              <strong>
                MS, Computer Science at{' '}
                <a href="https://uci.edu/" target="_blank" rel="noopener noreferrer">
                  UC Irvine
                </a>
              </strong>
              <br />
              {description}
            </p>
            <ShortcutHome />
          </div>
        </PostContent>
      </PostMain>
      <Footer />
    </Wrapper>
  );
}
