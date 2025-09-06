import Image from "next/image";

export default function Home() {
  return (
    <>
      <section className="relative flex flex-col items-center justify-center min-h-[70vh] text-center py-20">
        {/* Animated background effect */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-black via-neutral-900 to-neutral-800 animate-gradient bg-[length:400%_400%]" style={{filter: 'blur(40px)'}} />
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4 drop-shadow-lg">
          Hi, I'm <span className="text-gray-300">Talha</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mb-8 font-medium">
          MERN Stack Developer passionate about building modern, performant web applications with MongoDB, Express, React, and Node.js.
        </p>
        <a
          href="#projects"
          className="inline-block px-8 py-3 rounded-full bg-white text-black font-semibold text-lg shadow-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
        >
          View Projects
        </a>
      </section>
      {/* About Section */}
      <section id="about" className="relative flex flex-col items-center justify-center py-20 gap-8">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4">
          <Image
            width={100}
            height={100}
            src="/my pic.jpg"
            alt="Avatar"
            className="w-full h-full object-cover bg-neutral-900 rounded-full"
          />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">About Me</h2>
        <p className="text-gray-300 max-w-xl text-lg text-center mb-4">
          I am a passionate MERN Stack Developer with experience building scalable web applications using Next.js, Express, React, MongoDB, and PostgreSQL. I love solving problems, learning new technologies, and creating impactful digital experiences.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          {['MongoDB', 'PostgreSQL'	, 'Express', 'React', 'Node.js', 'JavaScript', 'TypeScript', 'Next.js', 'REST APIs', 'Tailwind CSS'].map(skill => (
            <span key={skill} className="px-4 py-1 rounded-full bg-neutral-900 text-white font-semibold text-sm shadow border border-gray-700/40">
              {skill}
            </span>
          ))}
        </div>
      </section>
      {/* Projects Section */}
      <section id="projects" className="relative flex flex-col items-center justify-center py-20 gap-10">
        <h2 className="text-3xl font-bold text-white mb-6">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
          {[
            {
              title: 'DevConnect',
              description: 'A social platform for developers to connect, share projects, and collaborate in real-time.',
              tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
              link: '#',
            },
            {
              title: 'TaskFlow',
              description: 'A productivity app to manage tasks, deadlines, and team collaboration with a sleek UI.',
              tech: ['Next.js', 'Express', 'MongoDB', 'Tailwind CSS'],
              link: '#',
            },
            {
              title: 'ShopEase',
              description: 'An e-commerce platform with secure authentication, product search, and payment integration.',
              tech: ['React', 'Node.js', 'Stripe', 'Redux'],
              link: '#',
            },
          ].map((project) => (
            <div key={project.title} className="bg-neutral-900 rounded-2xl shadow-lg p-6 flex flex-col gap-4 border border-gray-800 hover:border-white transition-colors">
              <h3 className="text-xl font-semibold text-white mb-1">{project.title}</h3>
              <p className="text-gray-300 text-base mb-2">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {project.tech.map((tech) => (
                  <span key={tech} className="px-3 py-0.5 rounded-full bg-neutral-800 text-white text-xs font-semibold border border-gray-700/40">
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-block px-4 py-2 rounded-full bg-white text-black font-semibold text-sm shadow hover:bg-gray-200 transition-colors"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="relative flex flex-col items-center justify-center py-20 gap-8">
        <h2 className="text-3xl font-bold text-white mb-4">Contact</h2>
        <p className="text-gray-300 text-lg text-center max-w-xl mb-6">
          Interested in working together or want to connect? Reach out via the links below!
        </p>
        <div className="flex gap-6">
          <a
            href="https://github.com/talha24603"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="bg-neutral-900 border border-gray-800 hover:border-white text-white p-4 rounded-full shadow-lg transition-colors text-2xl flex items-center justify-center"
          >
            <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.338 4.695-4.566 4.944.359.309.678.919.678 1.852 0 1.336-.012 2.417-.012 2.747 0 .267.18.579.688.481C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z"/></svg>
          </a>
          <a
            href="https://www.linkedin.com/in/talha24603/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="bg-neutral-900 border border-gray-800 hover:border-white text-white p-4 rounded-full shadow-lg transition-colors text-2xl flex items-center justify-center"
          >
            <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm15.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.841-1.563 3.039 0 3.6 2.001 3.6 4.6v5.596z"/></svg>
          </a>
          <a
            href="mailto:talha24603@gmail.com"
            aria-label="Email"
            className="bg-neutral-900 border border-gray-800 hover:border-white text-white p-4 rounded-full shadow-lg transition-colors text-2xl flex items-center justify-center"
          >
            <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24"><path d="M12 13.065 2.53 6.5A2 2 0 0 1 4 6h16a2 2 0 0 1 1.47.5zm9.47-5.5A2 2 0 0 1 22 8v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 .53-1.435l9.47 6.565z"/></svg>
          </a>
        </div>
      </section>
    </>
  );
}
