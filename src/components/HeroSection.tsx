'use client'
import Image from "next/image"
import Button from "./ui/Button";

const HeroSection = () => {
  return (
    <section className="flex flex-col items-center lg:flex-row justify-between px-6 py-12 lg:px-16 lg:py-20 w-full rounded-xl shadow-lg bg-white">

      {/* Left Section */}
      <div className="left w-[400px] lg:w-[600px] text-center lg:text-left">
        <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-500 to-indigo-500 text-transparent bg-clip-text">
          <p>{`I'm Sara`}</p>
          Front-end Developer
        </h2>

        <p className="text-lg text-slate-600 my-5">
          {`Passionate about building fast, responsive, and scalable web applications. Skilled in React.js, Next.js, and modern JavaScript/TypeScript, with a focus on clean code, performance optimization, and seamless user experiences. Let's connect and collaborate on innovative projects! 🌟🚀`}
        </p>

        <div className="flex gap-2 m-2 justify-center lg:justify-start">
          <Button
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:to-indigo-800"
          >
            Get Started
          </Button>

          <Button
            className="text-white bg-gradient-to-r from-gray-600 to-gray-600 hover:to-gray-800"
          >
            Watch Demo
          </Button>
        </div>
      </div>

      {/* Right Section */}
      <div className="right relative mt-10 lg:mt-0">
        <div className="absolute left-[25px] top-[25px] lg:left-[40px] lg:top-[35px] border-2 border-gray-600 h-[100%] w-[100%]"></div>
        <div className="absolute right-[25px] top-[-25px] lg:left-[25px] lg:top-[20px] border-2 border-indigo-500 h-[100%] w-[100%]"></div>
        <Image
          src={'/hero-illustration.png'}
          alt="hero-illustration"
          width={500}
          height={500}
          className="relative z-10 w-[350px] h-[200px] lg:w-[500px] lg:h-[350px]"
        />
      </div>
    </section>
  )
}

export default HeroSection;
