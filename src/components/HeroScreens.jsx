import { headlines } from '../data/projects.js'

const phone =
  'absolute overflow-clip rounded-[clamp(16px,2.5vw,38px)] border-[clamp(4px,.5vw,8px)] border-[#081A3A] bg-[#081A3A] shadow-[0_0_0_1.5px_rgba(163,198,255,.3),0_30px_50px_rgba(4,12,30,.45)] will-change-transform'
const screen = 'size-full object-cover object-top'

/** What stands behind the front phone: the project's website, or two more app screens. */
function Back({ project: { web, sides } }) {
  if (!web) {
    return sides.map((s, i) => (
      <div key={s.src} className={`${phone} top-[17%] w-[27%] ${i ? 'left-[62%]' : 'left-[32%]'}`}>
        <img {...s} sizes="(min-width: 1024px) 180px, 25vw" alt="" className={`block aspect-[540/1133] ${screen}`} />
      </div>
    ))
  }
  return (
    <div className="absolute top-[6%] right-0 w-[89%] overflow-clip rounded-[clamp(10px,1.3vw,20px)] bg-[#DDE3E8] shadow-[0_30px_60px_rgba(8,26,58,.38)]">
      <div className="flex h-[clamp(16px,2.1vw,32px)] items-center gap-[clamp(3px,.45vw,7px)] px-[1.6%]">
        {[0, 1, 2].map((i) => (
          <i key={i} className="size-[clamp(5px,.65vw,10px)] rounded-full bg-[#9FB0BF]" />
        ))}
      </div>
      <img {...web} sizes="(min-width: 1024px) 600px, 85vw" alt="" className={`block aspect-[1280/800] ${screen}`} />
    </div>
  )
}

/** The screens beside the headline. They change from one project to the next. */
export default function HeroScreens() {
  return (
    <div aria-hidden="true" className="relative [perspective:1500px] lg:-mr-[clamp(0px,calc((100vw-1290px)/2),120px)]">
      <div data-disc className="absolute top-1/2 left-[41%] -mt-[41%] -ml-[41%] aspect-square w-[82%] rounded-full bg-disc" />
      <div data-scene className="[transform-style:preserve-3d]">
        <div data-lean className="relative aspect-[1.3] w-full [transform-style:preserve-3d]">
          <div data-hero="web" className="absolute inset-0 [transform-style:preserve-3d]">
            {headlines.map(({ project }, i) => (
              <div key={project.name} data-back className={`absolute inset-0 will-change-transform ${i ? 'invisible' : ''}`}>
                <Back project={project} />
              </div>
            ))}
          </div>
          <div data-hero="phone" className={`${phone} bottom-0 left-0 w-[29%]`}>
            <div className="relative aspect-[540/1133] overflow-clip">
              {headlines.map(({ project }, i) => (
                <img key={project.name} data-phone {...(project.web ? project.phones[0] : project.phones[1])} sizes="(min-width: 1024px) 190px, 27vw" alt="" className={`absolute inset-0 ${screen} ${i ? 'invisible' : ''}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
