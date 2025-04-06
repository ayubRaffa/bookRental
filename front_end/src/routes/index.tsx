import BookCover from "@/components/BookCover"
import { Section } from "@/components/Section"
import { Features } from "@/ui/ServiceFeatures"
import { createFileRoute, Link, useRouteContext } from "@tanstack/react-router"
import { t } from "i18next"
import { Trans, useTranslation } from "react-i18next"
import { BiArrowBack, BiArrowToRight, BiHome, BiLeftArrow } from "react-icons/bi"
// import 'swiper/css';
// import 'swiper/css/effect-coverflow';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css/navigation';
import { EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import { BsArrowLeft, BsForward } from "react-icons/bs"
import { Fragment, useContext, useMemo } from "react"
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  useTranslation(["home"])
  const user = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0]
    },
  })

  const ActiveStep = useMemo(() => {
    return user.status !== "loggedIn" ? 1 : (!user.info?.subscription?._id ? 2 : (!user.info.rental_history.length ? 3 : 4))
  }, [user])


  const tObject = t('consts:HowTo', { returnObjects: true }) as [string, string, { text: string, to: string } | undefined][]

  return (
    <Section noBorder noWrap title={t('home:title')}
      icon={<BiHome />}
    >
      <div className={"flex flex-col gap-10"}>
        <div className=" flex flex-col gap-6 items-center ">
          <p className="relative text-center  self-center z-10">
            {t('home:subHeader')}
            <div className={"absolute top-0 left-1/2 w-screen h-2 bg-primary-light -translate-x-1/2 translate-y-1/2 -z-10"}>
            </div>
          </p>
          <h1 className="text-6xl self-center text-center my-8">
            {t('home:headline')}
          </h1>
          <div className="flex gap-3 items-center justify-center flex-wrap ">
            <BookCover
              noHovering
              contributor={"someone"}
              text={"lorem sim duckduckgo schema external language dangerouslySetInn"}
              title={"the dragon tatue"}
              imgSrc={"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fd28hgpri8am2if.cloudfront.net%2Fbook_images%2Fonix%2Fcvr9781668016138%2Fholly-9781668016138_hr.jpg&f=1&nofb=1&ipt=2417fd8d71acf6e27142640344ed05e39a52a1a528b1ed270ad622af4f14e817&ipo=images"} />

            <BookCover
              noHovering
              contributor={"nora robert"}
              text={"lorem sim duckduckgo schema external language dangerouslySetI"}
              title={"inheritance"}
              imgSrc={"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcheckreads.com%2Fwp-content%2Fuploads%2F2023%2F01%2F81VHV7QTtdL.jpeg&f=1&nofb=1&ipt=777137bedacf642817b604a2f03aed7adee11612be1970c03a4d73ad24772261&ipo=images"} />

            <BookCover
              noHovering
              contributor={"nora robert"}
              text={"lorem sim duckduckgo schema external language dangerouslySetI"}
              title={"inheritance"}
              imgSrc={"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fd28hgpri8am2if.cloudfront.net%2Fbook_images%2Fcvr9780743487603_9780743487603_hr.jpg&f=1&nofb=1&ipt=a06bef88778d12531c2cb313ce4bf985e943e2659c0227399df9f2c1fd7e99d7&ipo=images"} />

          </div>

        </div>
        <div className={"relative z-10 "}>
          <div className={"md:hidden absolute inset-y-0 w-[100vh] left-1/2 -translate-x-1/2 bg-primary rotate-12 -z-10"}></div>
          <Features extended />
        </div>

        <div className={"relative flex items-center gap-8 md:gap-20 lg:gap-24 flex-col lg:flex-row"}>
          <div className={"flex flex-col gap-2"}>
            <h1>
              {t('home:HowItWork')}
            </h1>
            <span>
              {t('home:HowItWorkSubHeading')}
            </span>
          </div>

          <div className={"absolute inset-y-0 w-[100vh] left-1/2 -translate-x-1/2 bg-primary rotate-12 -z-10"}></div>
          <div id={"howTo"} className={"  grid grid-cols-2 sm:grid-cols-3 grid-rows-3 gap-16 max-w-screen-sm object-center mx-auto "}>

            {typeof tObject === "object" && tObject.map((e, i) => {
              return (
                <div className={`step ${ActiveStep === i + 1 ? "active" : ""} `}>
                  <h3 className={"text-accent-light"}>{e[0]}</h3>
                  <p className={"text-sm"}>
                    {e[1]}
                  </p>
                  {e[2]
                    && <Link to={e[2].to}>
                      <strong className={"text-accent underline text-sm link"}>{e[2].text}</strong>
                    </Link>}
                  <FaArrowRightLong />
                </div>
              )
            })}

          </div>
        </div>

      </div>
    </Section >
  )
}
