import Button from "./ui/Button";
import Input from "./ui/Input";

const Contact = () => {
  return (
    <section id="contact" className="pt-40">
      <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-500 to-indigo-500 text-transparent bg-clip-text text-center">Contact Me</h2>
      <form className="flex flex-col gap-4  mx-auto mt-10  w-[400px] lg:w-[600px] items-center justify-center">
        <Input type="text" placeholder="Your Name" className=" w-full" />
        <Input type="email" placeholder="Your Email" className="w-full" />
        <textarea placeholder="Your Message" className="border-2 border-gray-300 rounded-sm py-2 px-4 focus:outline-none focus:border-blue-500 w-full h-32"></textarea>
        <Button
          type="submit"
          className=" text-white bg-gradient-to-r from-blue-500 to-indigo-500 w-full hover:to-indigo-800"  >Send Message</Button>
      </form>

    </section>
  )
}

export default Contact