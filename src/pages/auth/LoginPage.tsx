import { useNavigate, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useMutation } from '@tanstack/react-query';
import { App, Button, Checkbox, Form, Input } from 'antd';
import { Lock, LogIn, User } from 'lucide-react';
import { authApi, type LoginResponseData } from '@/api/auth.api';
import { getErrorMessage } from '@/api/client';
import type { ApiEnvelope } from '@/api/types';
import { useAuthStore } from '@/stores/auth.store';
import { Girih } from '@/components/ui/Ornament';

interface FormValues {
  username: string;
  password: string;
  remember: boolean;
}

const DEFAULT_TARGET = '/admin/news-list';

/** Faqat sayt ichidagi yo'llarga qaytaramiz (open redirect'dan himoya) */
function safeReturnUrl(value: string | null): string {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : DEFAULT_TARGET;
}

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { message } = App.useApp();
  const login = useAuthStore((s) => s.login);

  const mutation = useMutation({
    mutationFn: ({ username, password }: FormValues) => authApi.login({ username, password }),
    onSuccess: (res, values) => {
      // Ba'zan backend JSON'ni matn sifatida qaytaradi
      const body = (typeof res === 'string' ? JSON.parse(res) : res) as ApiEnvelope<LoginResponseData>;
      const sessionId = body?.data?.sessionId;
      const expiresAt = body?.data?.expiresAt;
      if (!sessionId || !expiresAt) {
        message.error('Serverdan sessiya ma’lumoti kelmadi');
        return;
      }
      login({ sessionId, expiresAt, remember: values.remember });
      navigate(safeReturnUrl(searchParams.get('returnUrl')), { replace: true });
    },
    onError: (error) => message.error(getErrorMessage(error)),
  });

  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden px-4 py-12">
      <Girih className="text-brand-900/[0.07] dark:text-white/[0.05]" fade="radial" />

      <div className="card relative w-full max-w-md animate-fade-up overflow-hidden p-8 shadow-[var(--shadow-card-hover)]">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-tilla-400" />
        <div className="mb-8 flex items-center gap-4">
          <img src="/assets/images/icons/logo.svg" alt="" className="size-14" />
          <div>
            <h1 className="text-2xl font-semibold">{t('HEADER.LOGO')}</h1>
            <p className="text-muted">{t('LOGIN.ADMIN_PANEL')}</p>
          </div>
        </div>

        <Form<FormValues> layout="vertical" size="large" requiredMark={false} initialValues={{ remember: false }} onFinish={(v) => mutation.mutate(v)}>
          <Form.Item name="username" label={t('LOGIN.USERNAME')} rules={[{ required: true, message: 'Login majburiy' }]}>
            <Input prefix={<User className="mr-1 size-4 text-muted" />} placeholder={t('LOGIN.USERNAME_PLACEHOLDER')} autoComplete="username" autoFocus />
          </Form.Item>
          <Form.Item name="password" label={t('LOGIN.PASSWORD')} rules={[{ required: true, message: 'Parol majburiy' }]}>
            <Input.Password prefix={<Lock className="mr-1 size-4 text-muted" />} placeholder={t('LOGIN.PASSWORD_PLACEHOLDER')} autoComplete="current-password" />
          </Form.Item>
          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>Meni eslab qol</Checkbox>
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={mutation.isPending} icon={<LogIn className="size-4" />}>
            {t('LOGIN.SIGNIN')}
          </Button>
        </Form>
      </div>
    </section>
  );
}
