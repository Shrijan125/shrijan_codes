import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const secondrowimages = [
    "/Microsoft_Office_Outlook_Logo.svg",
    "/Logo_Kyūshū_Denryoku.svg",
    "/Google_Calendar_icon_(2020).svg",
  ];

  const thirdrowimages = [
    "/github-mark-white.svg",
    "/Slack_icon_2019.svg",
    "/Notion-Logo-SVG_009.svg",
    "/zoom.jpeg",
    "/Google_Drive_icon_(2020).svg",
  ];

  const fourthrowimages = [
    "/Dropbox_(service)-Icon-Logo.wine.svg",
    "/67096ed995c868888ed718321b136a68.png",
    "/trello.png",
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-6xl h-screen items-center justify-between flex mx-auto px-5">
        <div className="w-[40%]">
          <h1 className="text-5xl text-gray-200 font-bold tracking-wider">
            Connect All Your
          </h1>
          <h2 className="text-5xl text-purple-100 font-bold tracking-wideront tracking-wider">
            Tools in One Place
          </h2>
          <p className="text-white mt-4 tracking-wide font-semibold">
            Flowtrack integrates seamlessly with the apps <br></br> your team
            already uses, so you never have to <br></br> break your workflow.
          </p>
          <button className="text-black mt-10 bg-white py-2 px-6 round font-semibold rounded-full">
            <div className="flex items-center justify-center gap-2">
              <ArrowUpRight></ArrowUpRight>
              See all integrations
            </div>
          </button>
        </div>
        <div className="w-[60%]">
          <div className="relative flex items-center justify-center mt-20">
            <div
              style={{
                transform: "perspective(10000px) rotateZ(-15deg)  skewX(10deg)",
                transformOrigin: "top left",
              }}
              className="relative grid grid-cols-7 gap-3 mask-[radial-gradient(ellipse_70%_60%_at_center,white_40%,transparent_70%)]"
            >
              {Array.from({ length: 7 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-50/10 w-20 h-20 rounded-md"
                ></div>
              ))}
              {Array.from({ length: 2 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-50/10 w-20 h-20 rounded-md relative"
                ></div>
              ))}
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-50/10 w-20 h-20 rounded-md relative"
                >
                  <Image
                    src={secondrowimages[index]}
                    fill
                    alt="image_logo"
                    className={`p-3 object-cover`}
                  ></Image>
                </div>
              ))}
              {Array.from({ length: 2 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-50/10 w-20 h-20 rounded-md relative"
                ></div>
              ))}
              <div className="bg-gray-50/10 w-20 h-20 rounded-md relative"></div>
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-50/10 w-20 h-20 rounded-md relative"
                >
                  <Image
                    src={thirdrowimages[index]}
                    fill
                    alt="image_logo"
                    className="p-3 object-cover"
                  ></Image>
                </div>
              ))}
              <div className="bg-gray-50/10 w-20 h-20 rounded-md relative"></div>

              {Array.from({ length: 2 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-50/10 w-20 h-20 rounded-md relative"
                ></div>
              ))}
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-50/10 w-20 h-20 rounded-md relative"
                >
                  <Image
                    src={fourthrowimages[index]}
                    fill
                    alt="image_logo"
                    className={`p-3 object-cover`}
                  ></Image>
                </div>
              ))}
              {Array.from({ length: 2 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-50/10 w-20 h-20 rounded-md relative"
                ></div>
              ))}
              {Array.from({ length: 7 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-50/10 w-20 h-20 rounded-md"
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
