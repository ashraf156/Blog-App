// This file serves as a central hub for re-exporting pre-typed Redux hooks.
// These imports are restricted elsewhere to ensure consistent
// usage of typed hooks throughout the application.
// We disable the ESLint rule here because this is the designated place
// for importing and re-exporting the typed versions of hooks.
/* eslint-disable no-restricted-imports */
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "./store"

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

// Auth hooks
export const useAuth = () => {
  const dispatch = useAppDispatch()
  const { user, token, loading, error } = useAppSelector(state => state.auth)

  return { user, token, loading, error, dispatch }
}

// Posts hooks
export const usePosts = () => {
  const dispatch = useAppDispatch()
  const { posts, currentPost, loading, error, totalPages, currentPage } =
    useAppSelector(state => state.posts)

  return {
    posts,
    currentPost,
    loading,
    error,
    totalPages,
    currentPage,
    dispatch,
  }
}

// Comments hooks
export const useComments = () => {
  const dispatch = useAppDispatch()
  const { comments, currentComment, loading, error, totalPages, currentPage } =
    useAppSelector(state => state.comments)

  return {
    comments,
    currentComment,
    loading,
    error,
    totalPages,
    currentPage,
    dispatch,
  }
}
