import React, { useState } from 'react'
import { Button } from './components/Button'
import { Input } from './components/Input'
import { Card, CardHeader, CardContent, CardFooter } from './components/Card'
import { Badge } from './components/Badge'
import { Modal } from './components/Modal'
import { Dropdown, DropdownItem } from './components/Dropdown'
import { Tabs } from './components/Tabs'
import { Alert } from './components/Alert'
import { Spinner } from './components/Spinner'
import { Tooltip } from './components/Tooltip'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')

  const tabs = [
    {
      id: 'overview',
      label: '概览',
      content: (
        <div className="space-y-4">
          <p>这是概览标签页的内容。</p>
          <Button variant="primary">了解更多</Button>
        </div>
      )
    },
    {
      id: 'features',
      label: '特性',
      content: (
        <div className="space-y-4">
          <p>这是特性标签页的内容。</p>
          <ul className="list-disc list-inside space-y-2">
            <li>现代化设计</li>
            <li>TypeScript支持</li>
            <li>响应式布局</li>
            <li>无障碍支持</li>
          </ul>
        </div>
      )
    },
    {
      id: 'docs',
      label: '文档',
      content: (
        <div className="space-y-4">
          <p>这是文档标签页的内容。</p>
          <Button variant="outline">查看完整文档</Button>
        </div>
      )
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* 头部 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            React UI Kit
          </h1>
          <p className="text-xl text-gray-600">
            一个现代化的React通用UI组件库
          </p>
        </div>

        {/* 按钮组件展示 */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold">按钮组件</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Button variant="primary">主要按钮</Button>
                <Button variant="secondary">次要按钮</Button>
                <Button variant="outline">轮廓按钮</Button>
                <Button variant="ghost">幽灵按钮</Button>
                <Button variant="danger">危险按钮</Button>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button size="sm">小按钮</Button>
                <Button size="md">中按钮</Button>
                <Button size="lg">大按钮</Button>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button loading>加载中</Button>
                <Button disabled>禁用按钮</Button>
                <Button leftIcon="🚀" rightIcon="→">带图标</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 输入框组件展示 */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold">输入框组件</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="用户名"
                placeholder="请输入用户名"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <Input
                label="邮箱"
                type="email"
                placeholder="请输入邮箱地址"
                error="请输入有效的邮箱地址"
              />
              <Input
                label="密码"
                type="password"
                placeholder="请输入密码"
                helperText="密码至少包含8个字符"
              />
              <Input
                label="搜索"
                placeholder="搜索..."
                leftIcon="🔍"
                rightIcon="⌘K"
              />
            </div>
          </CardContent>
        </Card>

        {/* 卡片组件展示 */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold">卡片组件</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-medium">基础卡片</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">这是一个基础卡片组件的内容。</p>
                </CardContent>
                <CardFooter>
                  <Button variant="primary" size="sm">操作</Button>
                </CardFooter>
              </Card>
              
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-medium">信息卡片</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">包含重要信息的卡片。</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" size="sm">了解更多</Button>
                </CardFooter>
              </Card>
              
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-medium">操作卡片</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">提供各种操作选项的卡片。</p>
                </CardContent>
                <CardFooter>
                  <div className="flex gap-2">
                    <Button variant="primary" size="sm">确认</Button>
                    <Button variant="ghost" size="sm">取消</Button>
                  </div>
                </CardFooter>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* 徽章组件展示 */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold">徽章组件</h2>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Badge variant="default">默认</Badge>
              <Badge variant="primary">主要</Badge>
              <Badge variant="success">成功</Badge>
              <Badge variant="warning">警告</Badge>
              <Badge variant="danger">危险</Badge>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              <Badge size="sm">小徽章</Badge>
              <Badge size="md">中徽章</Badge>
              <Badge size="lg">大徽章</Badge>
            </div>
          </CardContent>
        </Card>

        {/* 标签页组件展示 */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold">标签页组件</h2>
          </CardHeader>
          <CardContent>
            <Tabs tabs={tabs} />
          </CardContent>
        </Card>

        {/* 提示组件展示 */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold">提示组件</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert type="info" title="信息提示">
                这是一个信息提示，用于显示一般信息。
              </Alert>
              <Alert type="success" title="成功提示">
                操作已成功完成！
              </Alert>
              <Alert type="warning" title="警告提示">
                请注意，这是一个警告信息。
              </Alert>
              <Alert type="error" title="错误提示">
                发生了一个错误，请检查后重试。
              </Alert>
            </div>
          </CardContent>
        </Card>

        {/* 其他组件展示 */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold">其他组件</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* 加载动画 */}
              <div>
                <h3 className="text-lg font-medium mb-4">加载动画</h3>
                <div className="flex gap-4">
                  <Spinner size="sm" />
                  <Spinner size="md" />
                  <Spinner size="lg" />
                  <Spinner color="primary" />
                  <Spinner color="white" />
                </div>
              </div>

              {/* 下拉菜单 */}
              <div>
                <h3 className="text-lg font-medium mb-4">下拉菜单</h3>
                <Dropdown trigger={<Button variant="outline">点击展开 ▼</Button>}>
                  <DropdownItem onClick={() => alert('点击了选项1')}>
                    选项 1
                  </DropdownItem>
                  <DropdownItem onClick={() => alert('点击了选项2')}>
                    选项 2
                  </DropdownItem>
                  <DropdownItem onClick={() => alert('点击了选项3')}>
                    选项 3
                  </DropdownItem>
                  <DropdownItem disabled>
                    禁用选项
                  </DropdownItem>
                </Dropdown>
              </div>

              {/* 工具提示 */}
              <div>
                <h3 className="text-lg font-medium mb-4">工具提示</h3>
                <div className="flex gap-4">
                  <Tooltip content="这是顶部的提示">
                    <Button>顶部提示</Button>
                  </Tooltip>
                  <Tooltip content="这是底部的提示" placement="bottom">
                    <Button>底部提示</Button>
                  </Tooltip>
                  <Tooltip content="这是左侧的提示" placement="left">
                    <Button>左侧提示</Button>
                  </Tooltip>
                  <Tooltip content="这是右侧的提示" placement="right">
                    <Button>右侧提示</Button>
                  </Tooltip>
                </div>
              </div>

              {/* 模态框 */}
              <div>
                <h3 className="text-lg font-medium mb-4">模态框</h3>
                <Button onClick={() => setIsModalOpen(true)}>
                  打开模态框
                </Button>
                <Modal
                  isOpen={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                  title="示例模态框"
                >
                  <div className="space-y-4">
                    <p>这是一个模态框的示例内容。</p>
                    <p>你可以在这里放置任何内容，比如表单、图片、文本等。</p>
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                        取消
                      </Button>
                      <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                        确认
                      </Button>
                    </div>
                  </div>
                </Modal>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App 