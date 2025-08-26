import React from 'react'
import { Button } from './Button'

export const ButtonDemo: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4">按钮变体</h3>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">主要按钮</Button>
          <Button variant="secondary">次要按钮</Button>
          <Button variant="outline">轮廓按钮</Button>
          <Button variant="ghost">幽灵按钮</Button>
          <Button variant="danger">危险按钮</Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-4">按钮尺寸</h3>
        <div className="flex flex-wrap gap-4">
          <Button size="sm">小按钮</Button>
          <Button size="md">中按钮</Button>
          <Button size="lg">大按钮</Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-4">按钮状态</h3>
        <div className="flex flex-wrap gap-4">
          <Button loading>加载中</Button>
          <Button disabled>禁用按钮</Button>
          <Button leftIcon="🚀" rightIcon="→">带图标</Button>
        </div>
      </div>
    </div>
  )
} 