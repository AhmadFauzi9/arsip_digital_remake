"use client";
import ClearableInput from "@/components/ui/ClearableInput";

import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import { PREVIEW_ACCOUNTS } from "@/data/preview-accounts";
import { PREVIEW_INITIAL_PASSWORD } from "@/utils/previewCredentials";
import { previewRoleLabel } from "@/utils/previewRoles";
import useLoginController from "../controllers/useLoginController";
import "@/styles/login-reference.css";

function LoginIcon({ type, size = 22 }) {
  const names = { user: "user", lock: "lock", "eye-off": "eye-slash", eye: "eye", enter: "right-to-bracket", youtube: "youtube", facebook: "facebook", instagram: "instagram", tiktok: "tiktok", globe: "globe" };
  return names[type] ? <Icon name={names[type]} style={{width:size,height:size}} /> : null;
}

// Markup login disalin langsung dari SI-MATSAMA; perilaku form khusus pratinjau.
export default function LoginView() {
  const { name, setName, password, setPassword, showPassword, setShowPassword,
    loading, isCooldown, cooldown, handleSubmit, handleForgotPassword } = useLoginController();

  return (
    <main className="sim-page relative isolate flex min-h-dvh w-full items-center justify-center overflow-x-clip bg-[#e8eeeb] font-[Arial,Helvetica,sans-serif] text-[#07513f]">
      <div className="sim-background fixed inset-0 -z-10" aria-hidden="true" />
      <div className="sim-layout">
        <div className="sim-card-shell relative isolate mx-auto">
          <div className="sim-card">
            <div className="sim-art-panel" aria-hidden="true">
              <Image
                src="/illustrations/Background Arsip-Digital-Illustration.png"
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 720px"
                className="sim-art-stage"
                priority
              />
            </div>

            <section
              className="sim-form-panel"
              aria-label="Masuk ke SI-MATSAMA"
            >
              <div className="sim-form-content">
                <h1 className="sim-heading pb-3">Selamat Datang di</h1>
                <Image
                  src="/logos/SI-MATSAMA_logo_hijau.svg"
                  alt="SI-MATSAMA"
                  width={408}
                  height={110}
                  className="sim-logo"
                  priority
                />
                <p className="sim-subheading">
                  Kelola dokumen dan arsip akademik secara mudah, aman, dan
                  terintegrasi.
                </p>
                <form className="sim-form" onSubmit={handleSubmit}>
                  <label className="sim-input-wrap ui-focus-shell">
                    <span className="flex shrink-0 text-[#07513f]">
                      <LoginIcon type="user" />
                    </span>
                    <span className="sr-only">Username atau Email</span>
                    <ClearableInput
                      aria-label="Username atau Email"
                      className="sim-input"
                      type="text"
                      autoComplete="username"
                      placeholder="Username atau Email"
                      value={name}
                      onValueChange={value => setName(value)}
                      disabled={loading || isCooldown}
                      required
                    />
                  </label>
                  <label className="sim-input-wrap ui-focus-shell">
                    <span className="flex shrink-0 text-[#07513f]">
                      <LoginIcon type="lock" />
                    </span>
                    <span className="sr-only">Password</span>
                    <ClearableInput
                      aria-label="Password"
                      className="sim-input"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Password"
                      value={password}
                      onValueChange={value => setPassword(value)}
                      disabled={loading || isCooldown}
                      required
                    />
                    <button
                      className="sim-eye"
                      type="button"
                      aria-label={
                        showPassword
                          ? "Sembunyikan password"
                          : "Tampilkan password"
                      }
                      onClick={() => setShowPassword((visible) => !visible)}
                    >
                      <LoginIcon type={showPassword ? "eye" : "eye-off"} />
                    </button>
                  </label>
                  <button
                    className="sim-submit"
                    type="submit"
                    disabled={loading || isCooldown}
                  >
                    <LoginIcon type="enter" size={23} />
                    {isCooldown
                      ? `Coba lagi dalam ${cooldown}s`
                      : loading
                        ? "Memuat..."
                        : "MASUK"}
                  </button>
                </form>
                <Link href="/lupa-password" prefetch={false} onClick={handleForgotPassword} className="sim-forgot">Lupa password?</Link>
                <div className="sim-access">
                  <LoginIcon type="lock" size={15} />
                  <span>Akses khusus pengguna terdaftar</span>
                  <InfoHint label="Lihat akun login dummy" title="Akun login dummy"><p>Untuk mencoba portal frontend. Sandi awal akun contoh: <strong>{PREVIEW_INITIAL_PASSWORD}</strong>.</p><ul>{PREVIEW_ACCOUNTS.filter(account=>account.username!=="admin2").map(account=><li key={account.id}>{previewRoleLabel(account.role)}: <strong>{account.username}</strong></li>)}</ul></InfoHint>
                </div>
              </div>
            </section>
            {/* Lengkungan emas-putih: di belakang form dan ilustrasi utama */}
            <div className="sim-divider" aria-hidden="true">
              <img
                className="block h-full w-full"
                src="/illustrations/login-divider.svg"
                alt=""
              />
            </div>
          </div>
          {/* Ilustrasi menjadi layer di dalam batas kartu pada layout mobile. */}
          <div className="sim-art-foreground" aria-hidden="true">
            <Image
              src="/illustrations/Arsip-Digital-Illustration.png"
              alt=""
              fill
              sizes="(max-width: 560px) 100vw, 560px"
              className="sim-art-objects"
              priority
            />
          </div>
        </div>
        <footer className="sim-footer">
          <Icon
            src="/icons/medsos.svg"
            className="sim-medsos-icon"
            role="img"
            aria-label="Media sosial MTs Al Amiriyyah"
          />
          <span>MTs Al Amiriyyah Blokagung</span>
        </footer>
      </div>
    </main>
  );
}
