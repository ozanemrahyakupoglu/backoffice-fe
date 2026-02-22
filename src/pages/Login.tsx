import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Form, Input, Button, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const { Title, Text } = Typography;

interface LoginForm {
    email: string;
    password: string;
}

export default function Login() {
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/';

    const onFinish = async (values: LoginForm) => {
        setLoading(true);
        try {
            const success = await login(values.email, values.password);
            if (success) {
                message.success('Giriş başarılı!');
                navigate(from, { replace: true });
            } else {
                message.error('E-posta veya şifre hatalı!');
            }
        } catch {
            message.error('Bir hata oluştu. Lütfen tekrar deneyin.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            {/* Animated background */}
            <div className="login-bg">
                <div className="login-bg-shape shape-1" />
                <div className="login-bg-shape shape-2" />
                <div className="login-bg-shape shape-3" />
            </div>

            <div className="login-card">
                <div className="login-header">
                    <div className="login-logo">B</div>
                    <Title level={3} className="login-title">
                        Backoffice
                    </Title>
                    <Text className="login-subtitle">
                        Yönetim paneline giriş yapın
                    </Text>
                </div>

                <Form
                    name="login"
                    onFinish={onFinish}
                    layout="vertical"
                    size="large"
                    className="login-form"
                    requiredMark={false}
                >
                    <Form.Item
                        name="email"
                        label={<span className="form-label">E-posta</span>}
                        rules={[
                            { required: true, message: 'E-posta adresinizi girin' },
                            { type: 'email', message: 'Geçerli bir e-posta girin' },
                        ]}
                    >
                        <Input
                            prefix={<UserOutlined className="input-icon" />}
                            placeholder="ornek@sirket.com"
                            className="login-input"
                        />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        label={<span className="form-label">Şifre</span>}
                        rules={[{ required: true, message: 'Şifrenizi girin' }]}
                    >
                        <Input.Password
                            prefix={<LockOutlined className="input-icon" />}
                            placeholder="••••••••"
                            className="login-input"
                        />
                    </Form.Item>

                    <Form.Item style={{ marginBottom: 12 }}>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={loading}
                            block
                            className="login-btn"
                        >
                            Giriş Yap
                        </Button>
                    </Form.Item>

                    <div className="login-footer">
                        <Text type="secondary" style={{ fontSize: 13 }}>
                            Demo: herhangi bir e-posta ve şifre ile giriş yapabilirsiniz
                        </Text>
                    </div>
                </Form>
            </div>
        </div>
    );
}
