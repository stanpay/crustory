"use client";

import Link from "next/link";
import { useLocale, useT } from "@/components/i18n/LocaleProvider";
import { business } from "@/lib/business";

/** 약관 본문은 법적 효력을 위해 한국어 유지. 제목·안내만 로케일 적용. */
export function TermsContent() {
  const t = useT();
  const { locale } = useLocale();
  const legalNote = t("termsLegalNote");

  return (
    <div className="wrap section narrow">
      <header className="page-head" style={{ paddingTop: 0 }}>
        <h1>{t("termsTitle")}</h1>
        <p className="muted">{t("termsEffective")}</p>
        {locale !== "ko" && legalNote ? (
          <p className="muted" style={{ marginTop: 8 }}>
            {legalNote}
          </p>
        ) : null}
      </header>

      <div className="panel" lang="ko">
        <section>
          <h2>사업자 정보</h2>
          <ul className="policy-list">
            <li>
              상호(브랜드): {business.brand} ({business.brandEn})
            </li>
            <li>대표자: {business.ceo}</li>
            <li>사업자등록번호: {business.registrationNumber}</li>
            <li>사업장 소재지: {business.address}</li>
            <li>
              업태/종목: {business.businessType} / {business.businessItem}
            </li>
          </ul>
        </section>

        <section>
          <h2>제1조 (목적)</h2>
          <p>
            본 약관은 {business.brand}({business.brandEn}, 대표 {business.ceo},
            이하 &quot;회사&quot;)가 운영하는 웹사이트 및 모바일 애플리케이션(이하
            &quot;서비스&quot;)의 이용과 관련하여 회사와 이용자 간의 권리·의무 및
            책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
          </p>
        </section>

        <section>
          <h2>제2조 (정의)</h2>
          <p>본 약관에서 사용하는 용어의 정의는 다음과 같습니다.</p>
          <ol className="policy-list">
            <li>
              &quot;서비스&quot;란 회사가 제공하는 브랜드 소개, 상품·메뉴 안내, 문의 접수,
              회원 계정, 앱 푸시 안내 등 관련 제반 서비스를 말합니다.
            </li>
            <li>
              &quot;이용자&quot;란 본 약관에 따라 서비스를 이용하는 회원 및 비회원을 말합니다.
            </li>
            <li>
              &quot;회원&quot;이란 카카오 등 회사가 제공하는 로그인 수단으로 계정을 연동하여
              서비스를 이용하는 자를 말합니다.
            </li>
            <li>
              &quot;비회원&quot;이란 회원 가입 없이 서비스를 이용하는 자를 말합니다.
            </li>
          </ol>
        </section>

        <section>
          <h2>제3조 (약관의 게시와 개정)</h2>
          <ol className="policy-list">
            <li>
              회사는 본 약관의 내용을 서비스 초기 화면 또는 연결화면에 게시합니다.
            </li>
            <li>
              회사는 관련 법령을 위배하지 않는 범위에서 본 약관을 개정할 수 있으며,
              개정 시 적용일자 및 개정 사유를 명시하여 서비스에 공지합니다.
            </li>
            <li>
              이용자가 개정 약관 적용일 이후에도 서비스를 계속 이용하는 경우,
              개정 약관에 동의한 것으로 봅니다.
            </li>
          </ol>
        </section>

        <section>
          <h2>제4조 (서비스의 내용)</h2>
          <ol className="policy-list">
            <li>
              회사는 제주 혼행 라이프스타일 브랜드로서 러니(RUNIE) IP, 굿즈·상품 소개,
              피자·매장 안내, 문의 접수, 회원 계정 관리, 앱 푸시 안내 등을 제공합니다.
            </li>
            <li>
              현재 Shop은 상품 소개 목적이며, 온라인 장바구니·주문·결제 기능은
              제공하지 않습니다. 상품·협업 문의는{" "}
              <a href={business.kakaoChannel} target="_blank" rel="noreferrer">
                문의하기
              </a>
              를 이용해 주세요.
            </li>
            <li>
              피자·매장 이용 안내, 오픈 일정 등은{" "}
              <Link href="/pizza">Pizza</Link> 페이지 및 공식 인스타그램 공지를
              따릅니다.
            </li>
            <li>
              회사는 운영상·기술상 필요에 따라 서비스의 전부 또는 일부를 변경·중단할 수
              있으며, 상당한 변경이 있는 경우 사전에 공지합니다. 다만 긴급한 사유가
              있는 경우 사후에 공지할 수 있습니다.
            </li>
          </ol>
        </section>

        <section>
          <h2>제5조 (회원가입 및 탈퇴)</h2>
          <ol className="policy-list">
            <li>
              회원은 카카오 로그인을 통해 계정을 연동할 수 있습니다. 회사는 필요한
              경우 추가 정보를 요청할 수 있습니다.
            </li>
            <li>
              회원은{" "}
              <Link href="/account">계정 페이지</Link>에서 언제든지 회원탈퇴를
              요청할 수 있으며, 탈퇴 시 연동된 회원 정보 및 푸시 토큰 등 관련 정보는
              개인정보처리방침에 따라 처리됩니다.
            </li>
            <li>
              회사는 회원이 본 약관 또는 관련 법령을 위반한 경우 서비스 이용을
              제한하거나 회원 자격을 해지할 수 있습니다.
            </li>
          </ol>
        </section>

        <section>
          <h2>제6조 (이용자의 의무)</h2>
          <p>이용자는 다음 행위를 하여서는 안 됩니다.</p>
          <ol className="policy-list">
            <li>타인의 정보 도용, 허위 정보 등록</li>
            <li>회사 또는 제3자의 지적재산권·초상권 등 권리 침해</li>
            <li>서비스의 안정적 운영을 방해하는 행위</li>
            <li>법령 또는 공서양속에 반하는 행위</li>
            <li>기타 회사가 부적절하다고 판단하는 행위</li>
          </ol>
        </section>

        <section>
          <h2>제7조 (지적재산권)</h2>
          <ol className="policy-list">
            <li>
              서비스에 게시된 콘텐츠, 상표, 로고, 캐릭터(러니 등), 디자인, 문구 등에
              대한 지적재산권은 회사 또는 정당한 권리자에게 귀속됩니다.
            </li>
            <li>
              이용자는 회사의 사전 서면 동의 없이 이를 복제·배포·전송·변형하거나
              영리 목적으로 이용할 수 없습니다.
            </li>
          </ol>
        </section>

        <section>
          <h2>제8조 (면책)</h2>
          <ol className="policy-list">
            <li>
              회사는 천재지변, 불가항력, 이용자의 귀책사유로 인한 서비스 이용 장애에
              대하여 책임을 지지 않습니다.
            </li>
            <li>
              회사는 이용자가 서비스를 통해 기대하는 수익·효과를 얻지 못한 것에 대해
              책임을 지지 않습니다.
            </li>
            <li>
              외부 링크·SNS 등 제3자 서비스로 이동한 이후의 이용에 대해서는 해당
              서비스의 약관이 적용되며, 회사는 이에 대해 책임을 지지 않습니다.
            </li>
          </ol>
        </section>

        <section>
          <h2>제9조 (준거법 및 분쟁해결)</h2>
          <ol className="policy-list">
            <li>본 약관은 대한민국 법령에 따라 해석·적용됩니다.</li>
            <li>
              서비스 이용과 관련하여 분쟁이 발생한 경우 회사와 이용자는 성실히
              협의하여 해결하며, 협의가 이루어지지 않는 경우 관련 법령에 따른
              관할 법원에 제소할 수 있습니다.
            </li>
          </ol>
        </section>

        <section>
          <h2>제10조 (문의)</h2>
          <p>
            약관에 관한 문의는 이메일(
            <a href={`mailto:${business.email}`}>{business.email}</a>
            ),{" "}
            <a href={business.kakaoChannel} target="_blank" rel="noreferrer">
              카카오 채널 문의하기
            </a>
            , 또는 공식 인스타그램({business.instagramHandle})을 통해 접수해
            주세요. 관련 안내는 <Link href="/policies/guide">이용안내</Link> 및{" "}
            <Link href="/policies/privacy">개인정보처리방침</Link>을 함께 참고해
            주세요.
          </p>
        </section>
      </div>
    </div>
  );
}
