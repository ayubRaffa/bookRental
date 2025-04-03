import LoaderDiv from "@/components/loadersMaterials/LoaderDiv"
import { useForm } from "@tanstack/react-form"
import { useNavigate } from "@tanstack/react-router"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { t } from "i18next"
import { memo } from "react"
import { CiSearch } from "react-icons/ci"
import { z } from "zod"

const Searchbox = memo(({ setString }: { setString: React.Dispatch<React.SetStateAction<string>> }) => {
  const navigate = useNavigate()
  const form = useForm({
    defaultValues: {
      string: ""
    },
    onSubmit: async ({ value }) => {
      navigate({
        to: "/books/search", search: (s) => {
          return {
            ...s,
            string: value.string
          }
        }
      })
    },

    validators: {
      onChange: z.object({
        string: z.string().min(3).max(50)
      }),
      onChangeAsync: async ({ value }) => {
        setString(value.string)
        return undefined

      },
      onChangeAsyncDebounceMs: 500,
    },
    asyncDebounceMs: 500,
    validatorAdapter: zodValidator()
  })

  return (
    <div className='basis-full'>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className=' bg-background text-foreground flex justify-between gap-2 items-center py-1 px-2 rounded-lg'>
          <CiSearch className='size-5' />
          <form.Field
            name="string"
            children={(field) => {
              return (
                <label htmlFor="Fast_Search"  >
                  <input
                    type="text"
                    placeholder='search books, authors and series'
                    id={"Fast_Search"}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className='bg-transparent w-full text-start md:min-w-60 lg:min-w-80 '
                  />
                </label>
              )
            }}
          />
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <button type="submit" disabled={!canSubmit}>
                {isSubmitting ? (
                  <LoaderDiv loader={"bars"} className={"w-5 "} accent />
                ) : (
                  <small className='rounded p-0.5'>
                    {
                    t("search")
                    }
                  </small>
                )}
              </button>
            )}
          />
        </div>

      </form>
    </div>
  )
})

export default Searchbox