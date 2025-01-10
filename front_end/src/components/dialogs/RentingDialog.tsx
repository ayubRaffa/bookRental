import { IoConstruct } from "react-icons/io5"
import { AddUserAdresses, AddUserInfo, DeleteAddress, ReplaceAdresse, UpdateAddress } from "../userAddress"
import { Section } from "../Section"
import Dialog from "./Dialog"
import LoaderDiv from "../loadersMaterials/LoaderDiv"
import { useMemo, useState } from "react"
import { BookDetailsOptions } from "@/lib/Queries/booksQueries"
import { Link, useRouteContext } from "@tanstack/react-router"
import { useMutation, useQuery } from "@tanstack/react-query"
import { bookRentFn } from "@/lib/userQueries/userMutateOptions"
import { FaShippingFast } from "react-icons/fa"
import { LiaShippingFastSolid } from "react-icons/lia";
import { LuCheckCircle } from "react-icons/lu"
import { ErrorC } from "../errs/ErrorC"
import { updateUser } from "@/lib/user"
import { plans } from "../../../../utils/constants"
import { UserRentingStatsOptions } from "@/lib/Queries/userQueries"
export function BookRentingDialog({ book_id, setShow, show }: {
  book_id: string,
  show: boolean
  setShow: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const { userState: [user, dispatch] } = useRouteContext({ from: "__root__" })
  const { data, isSuccess } = useQuery(
    BookDetailsOptions(book_id)
  )
  const bookRentMutation = useMutation({
    mutationFn: bookRentFn,
    onSuccess(data, variables) {
      dispatch!(old => updateUser(old).booksReading(variables.book_id))

    },
    onError(error) {
      console.log("🚀 ~ onError ~ error:", error)

    },
  })

  const { data: rentsStats } = useQuery(UserRentingStatsOptions({ userInfo: user.info }))

  const activeAdresse = useMemo(() => user.info?.addresses.list.find(e => e.id === user.info?.addresses.active_address), [user.info?.addresses.active_address, user.info?.addresses.list])
  const activePlan = useMemo(() => plans.find(e => e.payPal_plan_id === user.info?.subscription?.payPal_plan_id), [user.info?.subscription?.payPal_plan_id])

  if (!isSuccess) return <LoaderDiv loader={"bars"} />

  return (
    <Dialog show={show} setShow={setShow} >

      <Section noWrap noBorder icon={
        <LiaShippingFastSolid />
      }  >
        <div className={"flex flex-col gap-4 pt-8"}>
          {activePlan && (
            <>
              <div className={"flex items-center gap-2 "}>
                <small>
                  max concurrent
                </small>
                <span>:</span>
                {rentsStats ? rentsStats.concurrentRentes - activePlan.max_concurrent_books : "pending..."}
              </div>
              <div className={"flex items-center gap-2 "}>
                <small>
                  num books left
                </small>
                <span>:</span>
                {rentsStats ? rentsStats.rentsInPeriod - activePlan.max_books_per_month : "pending..."}
              </div>
            </>
          )
          }
          <div className={"flex items-center gap-2 justify-between"}>
            <div className="">
              {data.book.details.title}
            </div>
            <div className={"flex items-center gap-2 "} >
              <span className="text-accent">available</span>
              <LuCheckCircle className="text-accent  size-5" />
            </div>
          </div>
          {/* <img src={data.} alt="" /> */}
          <div className={"border-t"}>
            <div className={"flex items-center gap-2 "}>
              <small>
                phone number
              </small>
              <span>:</span>
              <AddUserInfo fields={"phoneNum"} />
            </div>
            <div className="flex items-center gap-2 px-0.5">
              <small>
                dropping adresse
              </small>
              <span>:</span>
              <AddUserAdresses />
            </div>
            {activeAdresse ? (
              <div className="px-5  flex flex-col justify-between items-stretch gap-2">
                <div className={"shadow-md flex flex-col justify-between  gap-2  p-1 rounded-md relative"}>
                  <div className={"p-2"}>
                    <div className="flex items-start flex-wrap  items- center gap-2 p-0.5">
                      <small>
                        street
                      </small>
                      <span>:</span>
                      <em className={"max-w-96"}>
                        {activeAdresse.street1}
                      </em>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 p-0.5">
                      <small>
                        unit
                      </small>
                      <span>:</span>
                      <em className={"max-w-96"}>
                        {activeAdresse.unit}
                      </em>
                    </div>
                  </div>
                  <div className={"self-end flex gap-4 items-center"}>
                    {user.info?.addresses.active_address === activeAdresse.id && (
                      <strong className={"text-accent "}>
                        default
                      </strong>
                    )}
                    <UpdateAddress id={activeAdresse.id} street1={activeAdresse.street1} unit={activeAdresse.unit} />
                    <DeleteAddress id={activeAdresse.id} />
                  </div>
                </div>
              </div>
            ) : ""}

          </div>

          <div className={"border-t self-center"}>
            {user.info?.subscription
              ? (
                <>
                  {bookRentMutation.isPending ? (
                    <LoaderDiv loader={"dots"} accent />
                  ) : (
                    <button
                      className={" pt-8 px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary"}
                      onClick={() => {
                        bookRentMutation.mutate({ book_id, token: user.info!.token })
                      }}>
                      <strong className={" underline  uppercase"}>
                        send now
                      </strong>
                    </button>

                  )}
                </>
              )
              : user.status === "loggedIn"
                ? <Link to={"/user/plans"} state={{ __tempKey: location.pathname }} className={"py-2 rounded-lg text-primary text-center bg-accent"}  >
                  <strong className={" underline  uppercase"}>
                    subscribe
                  </strong>
                </Link>
                : (
                  <Link to={"/user/account"} state={{ __tempKey: location.pathname }} className={"py-2 px-4 rounded-lg text-primary text-center bg-accent"}  >
                    <strong className={" underline  uppercase"}>
                      sign in
                    </strong>
                  </Link>
                )}
          </div>
          {bookRentMutation.isError &&
            <ErrorC error={bookRentMutation.error} />
          }

        </div>
      </Section>
    </Dialog >
  )

}