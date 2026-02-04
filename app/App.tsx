import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatPage } from './components/ChatPage';
import { ManualsPage } from './components/ManualsPage';
import { CreateManualPage } from './components/CreateManualPage';
import { NotificationsPage } from './components/NotificationsPage';
import { AccountPage } from './components/AccountPage';
import { SettingsPage } from './components/SettingsPage';
import { Toaster } from './components/ui/sonner';

interface Manual {
  id: string;
  title: string;
  description: string;
  author: string;
  category: string;
  updatedAt: Date;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('chat');
  const [currentWorkspace, setCurrentWorkspace] = useState('営業部');
  const [manuals, setManuals] = useState<Manual[]>([
    {
      id: '1',
      title: '営業活動の基本手順',
      description: '新規顧客への営業活動における基本的な手順とポイントをまとめたマニュアルです。',
      author: '山田 太郎',
      category: '業務手順',
      updatedAt: new Date('2026-02-01'),
    },
    {
      id: '2',
      title: '見積書作成ガイド',
      description: '見積書の作成方法と注意点について解説します。',
      author: '佐藤 花子',
      category: '業務手順',
      updatedAt: new Date('2026-01-28'),
    },
    {
      id: '3',
      title: 'CRMシステム利用方法',
      description: '顧客管理システムの基本的な操作方法と活用のコツを説明します。',
      author: '鈴木 一郎',
      category: '技術文書',
      updatedAt: new Date('2026-01-25'),
    },
    {
      id: '4',
      title: '経費精算のルール',
      description: '経費精算に関する社内規定と申請手順について。',
      author: '田中 美咲',
      category: '社内規定',
      updatedAt: new Date('2026-01-20'),
    },
    {
      id: '5',
      title: 'よくある質問（FAQ）',
      description: '営業活動でよく寄せられる質問とその回答をまとめました。',
      author: '高橋 健太',
      category: 'FAQ',
      updatedAt: new Date('2026-01-15'),
    },
    {
      id: '6',
      title: 'プレゼンテーション資料作成のコツ',
      description: '効果的なプレゼンテーション資料の作成方法とデザインのポイント。',
      author: '伊藤 優子',
      category: 'その他',
      updatedAt: new Date('2026-01-10'),
    },
  ]);

  const handleCreateManual = (manual: {
    title: string;
    description: string;
    category: string;
    content: string;
  }) => {
    const newManual: Manual = {
      id: Date.now().toString(),
      title: manual.title,
      description: manual.description,
      author: '山田 太郎', // 現在のユーザー
      category: manual.category,
      updatedAt: new Date(),
    };
    setManuals((prev) => [newManual, ...prev]);
    setCurrentPage('manuals');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'chat':
        return <ChatPage />;
      case 'manuals':
        return (
          <ManualsPage
            onCreateManual={() => setCurrentPage('create-manual')}
            manuals={manuals}
          />
        );
      case 'create-manual':
        return (
          <CreateManualPage
            onBack={() => setCurrentPage('manuals')}
            onSave={handleCreateManual}
          />
        );
      case 'notifications':
        return <NotificationsPage />;
      case 'account':
        return <AccountPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <ChatPage />;
    }
  };

  return (
    <div className="h-screen flex bg-background">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        currentWorkspace={currentWorkspace}
        onWorkspaceChange={setCurrentWorkspace}
        notificationCount={5}
      />
      <main className="flex-1 overflow-hidden">{renderPage()}</main>
      <Toaster />
    </div>
  );
}