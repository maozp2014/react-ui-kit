import React, { useState } from 'react'
import { cn } from '@/utils/cn'

export interface Tab {
  id: string
  label: string
  content: React.ReactNode
  disabled?: boolean
}

export interface TabsProps {
  tabs: Tab[]
  defaultActiveTab?: string
  className?: string
  variant?: 'default' | 'pills' | 'underline'
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultActiveTab,
  className,
  variant = 'default'
}) => {
  const [activeTab, setActiveTab] = useState(defaultActiveTab || tabs[0]?.id)

  const variantClasses = {
    default: 'border-b border-gray-200',
    pills: 'space-x-1',
    underline: 'border-b border-gray-200'
  }

  const tabClasses = {
    default: 'px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300',
    pills: 'px-3 py-2 text-sm font-medium rounded-md',
    underline: 'px-4 py-2 text-sm font-medium border-b-2'
  }

  const activeTabClasses = {
    default: 'border-blue-500 text-blue-600',
    pills: 'bg-blue-100 text-blue-700',
    underline: 'border-blue-500 text-blue-600'
  }

  const inactiveTabClasses = {
    default: 'border-transparent',
    pills: 'text-gray-500 hover:text-gray-700 hover:bg-gray-100',
    underline: 'border-transparent text-gray-500 hover:text-gray-700'
  }

  return (
    <div className={className}>
      <div className={cn('flex', variantClasses[variant])}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            disabled={tab.disabled}
            className={cn(
              tabClasses[variant],
              activeTab === tab.id ? activeTabClasses[variant] : inactiveTabClasses[variant],
              tab.disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div className="mt-4">
        {tabs.find(tab => tab.id === activeTab)?.content}
      </div>
    </div>
  )
}

export { Tabs } 