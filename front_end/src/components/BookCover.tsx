
import { Link } from "@tanstack/react-router"
import "../bookCover.css"

const BookCover = ({ imgSrc, text, title, contributor, noHovering }: { noHovering?: boolean, contributor: string, imgSrc: string, title: string, text: string }) => {
  return (
    <div id={"bookCover"}>
      <div className={`component ${noHovering ? "" : "hover"}`}>
        <ul className="align">
          <li>
            <figure className="book">

              {/*  <!-- Front --> */}

              <ul className="hardcover_front">
                <li>
                  <div className="coverDesign ">
                    <img className="img" src={imgSrc} />
                  </div>
                </li>
                <li></li>
              </ul>

              {/*  <!-- Pages --> */}

              <ul className="page">
                <li></li>
                <li>
                  <div>
                    <h3>{title}</h3>
                    <div className={"flex gap-2 items-center justify-center"}>
                      <small>by</small>
                      <Link className={"text-accent underline"} to={"/Contributor/$Cont_id"} params={{ Cont_id: contributor }}>
                        <span>{contributor}</span>
                      </Link>
                    </div>
                    <p className={"text-sm"}>
                      {text}
                    </p>
                  </div>
                </li>
                <li className={""}>
                  <a className="btn text-accent" href="#">
                    <strong>Borrow</strong>
                  </a>
                </li>
                <li className={""}></li>
                <li className={""}>

                </li>
              </ul>

              {/* <!-- Back --> */}

              {/* <ul className="hardcover_back">
                <li></li>
                <li></li>
              </ul>
              <ul className="book_spine">
                <li>sdfsdf</li>
                <li></li>
              </ul>
              <figcaption>
                <h1>Fivera.net</h1>
                <span>By Nikola Petrovic</span>
                <p>Website dedicated to sharing resources</p>
              </figcaption> */}
            </figure>
          </li>
        </ul>
      </div>

    </div >
  )
}

export default BookCover