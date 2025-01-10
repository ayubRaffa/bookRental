import Dialog from '@/components/dialogs/Dialog'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import { Section } from '@/components/Section'
import { AddUserAdresses, ReplaceAdresse } from '@/components/userAddress'
import { BookDetailsOptions } from '@/lib/Queries/booksQueries'
import { bookRentFn } from '@/lib/userQueries/userMutateOptions'
import { useMutation, useQuery } from '@tanstack/react-query'
import { createFileRoute, useRouteContext } from '@tanstack/react-router'
import { act, useMemo, useState } from 'react'
import { IoConstruct } from 'react-icons/io5'

export const Route = createFileRoute('/(rentals)/rentals/$book_id')({

  component: C,
})


function C({ book_id }: { book_id: string }) {

}