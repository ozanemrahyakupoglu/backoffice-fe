import { Typography, Card, Form, Input, Button, Switch, Divider, Space } from 'antd';

const { Title } = Typography;

export default function Settings() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
                <Title level={4} style={{ margin: 0 }}>Ayarlar</Title>
                <p style={{ color: '#94a3b8', fontSize: 14, marginTop: 4 }}>
                    Uygulama ayarlarını yönetin
                </p>
            </div>

            <Card bordered={false} style={{ borderRadius: 12 }}>
                <Title level={5}>Genel Ayarlar</Title>
                <Divider />
                <Form layout="vertical" style={{ maxWidth: 480 }}>
                    <Form.Item label="Site Adı">
                        <Input defaultValue="Backoffice" size="large" />
                    </Form.Item>
                    <Form.Item label="İletişim E-postası">
                        <Input defaultValue="admin@example.com" size="large" />
                    </Form.Item>
                    <Form.Item label="Bakım Modu">
                        <Space>
                            <Switch />
                            <span style={{ color: '#64748b' }}>Siteyi bakım moduna al</span>
                        </Space>
                    </Form.Item>
                    <Form.Item>
                        <Button
                            type="primary"
                            size="large"
                            style={{
                                background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                                border: 'none',
                                borderRadius: 10,
                                fontWeight: 500,
                                boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
                            }}
                        >
                            Kaydet
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
}
