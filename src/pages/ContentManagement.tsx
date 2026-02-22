import { Typography, Card, Table, Tag, Space, Button, Input } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Title } = Typography;

interface Content {
    key: string;
    title: string;
    category: string;
    author: string;
    status: 'published' | 'draft' | 'archived';
    date: string;
}

const contentData: Content[] = [
    { key: '1', title: 'Yeni Ürün Lansmanı', category: 'Duyuru', author: 'Ahmet Yılmaz', status: 'published', date: '2025-02-20' },
    { key: '2', title: 'Kullanım Kılavuzu v2', category: 'Doküman', author: 'Ayşe Kaya', status: 'draft', date: '2025-02-19' },
    { key: '3', title: 'Güncelleme Notları', category: 'Blog', author: 'Mehmet Demir', status: 'published', date: '2025-02-18' },
    { key: '4', title: 'SSS Sayfası', category: 'Destek', author: 'Fatma Şahin', status: 'archived', date: '2025-02-15' },
];

const columns: ColumnsType<Content> = [
    {
        title: 'Başlık',
        dataIndex: 'title',
        key: 'title',
        render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>,
    },
    {
        title: 'Kategori',
        dataIndex: 'category',
        key: 'category',
        render: (cat) => <Tag color="blue">{cat}</Tag>,
    },
    {
        title: 'Yazar',
        dataIndex: 'author',
        key: 'author',
    },
    {
        title: 'Durum',
        dataIndex: 'status',
        key: 'status',
        render: (status) => {
            const map: Record<string, { color: string; label: string }> = {
                published: { color: 'success', label: 'Yayında' },
                draft: { color: 'warning', label: 'Taslak' },
                archived: { color: 'default', label: 'Arşiv' },
            };
            const s = map[status];
            return <Tag color={s.color}>{s.label}</Tag>;
        },
    },
    {
        title: 'Tarih',
        dataIndex: 'date',
        key: 'date',
        render: (text) => <span style={{ color: '#94a3b8' }}>{text}</span>,
    },
];

export default function ContentManagement() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <Title level={4} style={{ margin: 0 }}>İçerik Yönetimi</Title>
                    <p style={{ color: '#94a3b8', fontSize: 14, marginTop: 4 }}>
                        Tüm içerikleri yönetin
                    </p>
                </div>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    size="large"
                    style={{
                        background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                        border: 'none',
                        borderRadius: 10,
                        fontWeight: 500,
                        height: 42,
                        boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
                    }}
                >
                    Yeni İçerik
                </Button>
            </div>

            <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                <div style={{ marginBottom: 16 }}>
                    <Input
                        placeholder="İçerik ara..."
                        prefix={<SearchOutlined style={{ color: '#94a3b8' }} />}
                        style={{ maxWidth: 320, borderRadius: 8, height: 40 }}
                    />
                </div>
                <Table columns={columns} dataSource={contentData} pagination={{ pageSize: 10 }} />
            </Card>
        </div>
    );
}
