import { Typography, Table, Tag, Space, Button, Input, Card, Avatar } from 'antd';
import {
    PlusOutlined,
    SearchOutlined,
    UserOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import './Users.css';

const { Title } = Typography;

interface User {
    key: string;
    name: string;
    email: string;
    role: string;
    status: 'active' | 'inactive';
    lastLogin: string;
}

const usersData: User[] = [
    { key: '1', name: 'Ahmet Yılmaz', email: 'ahmet@example.com', role: 'Admin', status: 'active', lastLogin: '2 saat önce' },
    { key: '2', name: 'Ayşe Kaya', email: 'ayse@example.com', role: 'Editör', status: 'active', lastLogin: '5 saat önce' },
    { key: '3', name: 'Mehmet Demir', email: 'mehmet@example.com', role: 'Kullanıcı', status: 'inactive', lastLogin: '2 gün önce' },
    { key: '4', name: 'Fatma Şahin', email: 'fatma@example.com', role: 'Editör', status: 'active', lastLogin: '1 saat önce' },
    { key: '5', name: 'Ali Öztürk', email: 'ali@example.com', role: 'Kullanıcı', status: 'active', lastLogin: '30 dakika önce' },
];

const columns: ColumnsType<User> = [
    {
        title: 'Kullanıcı',
        dataIndex: 'name',
        key: 'name',
        render: (text, record) => (
            <Space>
                <Avatar size="small" icon={<UserOutlined />} style={{ backgroundColor: '#4f46e5' }} />
                <div>
                    <div style={{ fontWeight: 500 }}>{text}</div>
                    <div style={{ color: '#94a3b8', fontSize: 12 }}>{record.email}</div>
                </div>
            </Space>
        ),
    },
    {
        title: 'Rol',
        dataIndex: 'role',
        key: 'role',
        render: (role) => {
            const colors: Record<string, string> = { Admin: 'purple', Editör: 'blue', Kullanıcı: 'default' };
            return <Tag color={colors[role]}>{role}</Tag>;
        },
    },
    {
        title: 'Durum',
        dataIndex: 'status',
        key: 'status',
        render: (status) => (
            <Tag color={status === 'active' ? 'success' : 'default'}>
                {status === 'active' ? 'Aktif' : 'Pasif'}
            </Tag>
        ),
    },
    {
        title: 'Son Giriş',
        dataIndex: 'lastLogin',
        key: 'lastLogin',
        render: (text) => <span style={{ color: '#94a3b8' }}>{text}</span>,
    },
];

export default function Users() {
    return (
        <div className="users-page">
            <div className="page-header">
                <div>
                    <Title level={4} style={{ margin: 0 }}>Kullanıcılar</Title>
                    <p className="page-subtitle">Tüm kullanıcıları yönetin</p>
                </div>
                <Button type="primary" icon={<PlusOutlined />} size="large" className="add-btn">
                    Yeni Kullanıcı
                </Button>
            </div>

            <Card bordered={false} className="table-card">
                <div className="table-toolbar">
                    <Input
                        placeholder="Kullanıcı ara..."
                        prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
                        className="search-input"
                    />
                </div>
                <Table columns={columns} dataSource={usersData} pagination={{ pageSize: 10 }} />
            </Card>
        </div>
    );
}
