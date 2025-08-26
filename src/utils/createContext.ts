import { createContext, useContext, type ReactNode } from 'react'

/**
 * 创建带有错误处理的Context
 */
export function createContext<T>(displayName: string, defaultValue?: T) {
  const Context = createContext<T | undefined>(defaultValue)
  Context.displayName = displayName

  function useSafeContext() {
    const context = useContext(Context)
    if (context === undefined) {
      throw new Error(`${displayName} must be used within a ${displayName}Provider`)
    }
    return context
  }

  return [Context.Provider, useSafeContext] as const
} 