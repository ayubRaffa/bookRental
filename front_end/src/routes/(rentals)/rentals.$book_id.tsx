import Dialog from '@/components/dialogs/Dialog'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import { Section } from '@/components/Section'
import { AddUserAdresses, ReplaceAdresse } from '@/components/userAddress'
import { BookDetailsOptions } from '@/lib/Queries/booksQueries'
import { useMutation, useQuery } from '@tanstack/react-query'
import { createFileRoute, useRouteContext } from '@tanstack/react-router'
import { fallback, zodSearchValidator } from '@tanstack/router-zod-adapter'
import { act, useMemo, useState } from 'react'
import { IoConstruct } from 'react-icons/io5'
import { z } from 'zod'
// PageNum: fallback(z.number().min(1).optional(), 1),

export const Route = createFileRoute('/(rentals)/rentals/$book_id')({

  component: C,
  // loaderDeps({ search }) {
  //   return { search }
  // },
  // loader({
  //   context: {
  //     queryClient,
  //     userState,
  //   },
  //   deps: { search },
  // }) {
  //   return queryClient.ensureInfiniteQueryData(
  //     FilteredBooksOptions({
  //       ...search,
  //       primaryGenres: userState[0]?.preferences.primaryGenres,
  //     }),
  //   )
  // },
})


function C() {

}