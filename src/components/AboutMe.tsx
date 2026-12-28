export default function AboutMe() {
  return (
    <div className="flex flex-col gap-2 border p-4 rounded-2xl bg-green-900 text-white">
      <h4 className="font-VT323 text-2xl text-center text-yellow-500 ">
        About Me
      </h4>

      {/* Top: the image on the left, name and age on the right */}
      <div className="flex items-center gap-4">
        <img
          src="/profile.jpeg"
          alt="Enzo Giacomini"
          className="h-20 w-20 rounded-md"
        />
        <div>
          <p className="font-bold">Enzo Giacomini</p>
          <p className="text-sm">Age: 20</p>
        </div>
      </div>

      {/* Bottom: the other infos */}
      <p className="text-sm">University: UFPel</p>
      <p className="text-sm">Course: Computer Engineering</p>
      <div className="flex gap-4 text-sm text-yellow-500 underline">
        <a href="https://github.com/EnzoGiacomini" target="_blank">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/enzogiacomini/" target="_blank">
          LinkedIn
        </a>
      </div>
    </div>
  );
}
