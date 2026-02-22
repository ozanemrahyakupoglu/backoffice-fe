import { Card, Col, Row, Statistic, Typography, Table, Tag, Space } from 'antd';
import {
    UserOutlined,
    ShoppingCartOutlined,
    RiseOutlined,
    EyeOutlined,
    ArrowUpOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import './Dashboard.css';

const { Title } = Typography;

interface RecentActivity {
    key: string;
    user: string;
    action: string;
    target: string;
    date: string;
    status: 'success' | 'warning' | 'processing';
}

const statsData = [
    {
        title: 'Toplam Kullanıcı',
        value: 2840,
        prefix: <UserOutlined />,
        growth: 12.5,
        color: '#4f46e5',
        bg: 'linear-gradient(135deg, #eef2ff, #e0e7ff)',
    },
    {
        title: 'Siparişler',
        value: 1253,
        prefix: <ShoppingCartOutlined />,
        growth: 8.2,
        color: '#059669',
        bg: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
    },
    {
        title: 'Gelir',
        value: 52480,
        prefix: <RiseOutlined />,
        growth: 23.1,
        color: '#d97706',
        bg: 'linear-gradient(135deg, #fffbeb, #fef3c7)',
        isCurrency: true,
    },
    {
        title: 'Sayfa Görüntüleme',
        value: 48920,
        prefix: <EyeOutlined />,
        growth: 5.4,
        color: '#dc2626',
        bg: 'linear-gradient(135deg, #fef2f2, #fecaca)',
    },
];

const recentData: RecentActivity[] = [
    {
        key: '1',
        user: 'Ahmet Yılmaz',
        action: 'Yeni kayıt',
        target: 'Kullanıcılar',
        date: '2 dakika önce',
        status: 'success',
    },
    {
        key: '2',
        user: 'Ayşe Kaya',
        action: 'Sipariş oluşturdu',
        target: '#ORD-2847',
        date: '15 dakika önce',
        status: 'processing',
    },
    {
        key: '3',
        user: 'Mehmet Demir',
        action: 'İçerik güncelledi',
        target: 'Blog Yazısı',
        date: '1 saat önce',
        status: 'success',
    },
    {
        key: '4',
        user: 'Fatma Şahin',
        action: 'Ödeme bekleniyor',
        target: '#ORD-2845',
        date: '2 saat önce',
        status: 'warning',
    },
    {
        key: '5',
        user: 'Ali Öztürk',
        action: 'Hesap güncelledi',
        target: 'Profil',
        date: '3 saat önce',
        status: 'success',
    },
];

const columns: ColumnsType<RecentActivity> = [
    {
        title: 'Kullanıcı',
        dataIndex: 'user',
        key: 'user',
        render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>,
    },
    {
        title: 'İşlem',
        dataIndex: 'action',
        key: 'action',
    },
    {
        title: 'Hedef',
        dataIndex: 'target',
        key: 'target',
        render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
        title: 'Tarih',
        dataIndex: 'date',
        key: 'date',
        render: (text) => <span style={{ color: '#94a3b8' }}>{text}</span>,
    },
    {
        title: 'Durum',
        dataIndex: 'status',
        key: 'status',
        render: (status) => {
            const statusMap = {
                success: { color: 'success', label: 'Tamamlandı' },
                warning: { color: 'warning', label: 'Bekliyor' },
                processing: { color: 'processing', label: 'İşleniyor' },
            };
            const s = statusMap[status];
            return <Tag color={s.color}>{s.label}</Tag>;
        },
    },
];

export default function Dashboard() {
    return (
        <div className="dashboard">
            <div className="page-header">
                <Title level={4} style={{ margin: 0 }}>
                    Dashboard
                </Title>
                <p className="page-subtitle">Genel bakış ve istatistikler</p>
            </div>

            <Row gutter={[20, 20]} className="stats-row">
                {statsData.map((stat) => (
                    <Col xs={24} sm={12} lg={6} key={stat.title}>
                        <Card
                            className="stat-card"
                            style={{ background: stat.bg }}
                            bordered={false}
                        >
                            <div className="stat-icon" style={{ color: stat.color }}>
                                {stat.prefix}
                            </div>
                            <Statistic
                                title={
                                    <span style={{ color: '#64748b', fontWeight: 500 }}>
                                        {stat.title}
                                    </span>
                                }
                                value={stat.value}
                                prefix={stat.isCurrency ? '₺' : undefined}
                                valueStyle={{
                                    color: '#1e293b',
                                    fontWeight: 700,
                                    fontSize: 28,
                                }}
                            />
                            <Space className="stat-growth">
                                <ArrowUpOutlined style={{ color: '#059669', fontSize: 12 }} />
                                <span style={{ color: '#059669', fontWeight: 600, fontSize: 13 }}>
                                    %{stat.growth}
                                </span>
                                <span style={{ color: '#94a3b8', fontSize: 13 }}>
                                    geçen aya göre
                                </span>
                            </Space>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Card
                className="activity-card"
                title={
                    <span style={{ fontWeight: 600 }}>Son Aktiviteler</span>
                }
                bordered={false}
            >
                <Table
                    columns={columns}
                    dataSource={recentData}
                    pagination={false}
                    size="middle"
                />
            </Card>
        </div>
    );
}
