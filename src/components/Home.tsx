import React, { useRef } from 'react';

const Home: React.FC = () => {
	const aboutRef = useRef<HTMLParagraphElement>(null);
    const projectsRef = useRef<HTMLParagraphElement>(null);

	const scrollToSection = (ref: React.RefObject<HTMLParagraphElement>) => {
        if (ref.current) {
            ref.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
    	<div className="flex flex-col lg:flex-row mx-auto w-full max-w-screen-lg pr-8 lg:px-0 -space-y-16 lg:space-y-4 lg:space-x-32">
    		<main className="mx-auto p-4 w-full lg:w-[calc(50%-1rem)] text-white text-lg leading-relaxed mr-4 mb-6 lg:mb-0">
				<div className="sticky top-20">
					<div className="flex justify-center items-center mb-14 lg:mb-20">
						<div>
							<h1 className="text-4xl lg:text-5xl font-bold leading-none mb-2">
								<button onClick={() => scrollToSection(aboutRef)} className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-100">Blake Minix</button>
							</h1>
							<h1 className="text-sm lg:text-lg font-bold leading-none">
								<a href="https://www.gatech.edu/"  target="_blank" rel="noopener noreferrer" className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-100">Georgia Institute of Technology</a>
							</h1>
						</div>
					</div>
					<div className='ml-4 mb-12 lg:mb-24'>
                    	<button onClick={() => scrollToSection(aboutRef)}><span className="font-bold text-2xl lg:text-3xl bg-clip-text">About Me</span></button>
						<br /><br />
                	</div>
					<div className='p-4 flex items-center'>
						<a href="https://www.linkedin.com/in/blakeminix/" target="_blank" rel="noopener noreferrer" className="mr-10">
							<img src="/LinkedIn.png" alt="LinkedIn" className="w-8 lg:w-8 h-8 lg:h-8" />
						</a>
						<a href="https://github.com/blakeminix" target="_blank" rel="noopener noreferrer" className="mr-10">
							<img src="/GitHub.png" alt="GitHub" className="w-8 lg:w-10 h-8 lg:h-10 rounded-full" />
						</a>
					</div>
				</div>
			</main>
			<main className="mx-auto p-4 w-full lg:w-[calc(56%)] text-white text-lg leading-relaxed mt-6 lg:mt-0 ml-4 lg:ml-0">
				<p className="h-14" ref={aboutRef}></p>
				<p className="rounded-lg text-base mb-4 lg:mb-12" id="about">
			 		I graduated with a Bachelor's degree in computer science from <a href="https://www.gatech.edu/" target="_blank" rel="noopener noreferrer" className='text-blue-400 hover:underline'>Georgia Tech</a> in December 2024, with threads in Systems & Architecture and Information Internetworks.<br /><br />
					My coursework focused primarily on computer science, computer engineering, computer networking, software engineering, and mathematics.<br /><br />
			 		In my free time, I enjoy coding, problem-solving, building projects, and learning new technologies.
			 		I'm always looking for new opportunities to learn and grow, so if you have any questions or would like to connect, feel free to reach out.
				</p>
				<p className="h-8" ref={projectsRef}></p>
				<p className="rounded-lg text-3xl mb-6 lg:mb-8" id="projects">
					
				</p>
				<ul role="list" className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 gap-6 mb-20">
				</ul>
			</main>
		</div>
    );
}

export default Home;