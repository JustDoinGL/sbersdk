import { ASSETS, AvatarArm, CardLayout } from "@products/domain/shared/5_shared";
import { FC } from "react";

import { PolicyholderForm } from "./Form";
import { InsuredPerson } from "./insured_person";
import { PolicyholderModal } from "./modal";

type PolicyholderInlineProps = {
  displayMode: "policyholderInline";
};

type PolicyholderModalProps = {
  displayMode: "policyholderModal";
};

type InsuredInlineProps = {
  prefix: "policyholder" | `insureds.${number}`;
  displayMode: "insuredInline";
  onSave: () => void | Promise<void>;
};

type InsuredModalProps = {
  prefix: "policyholder" | `insureds.${number}`;
  displayMode: "insuredModal";
  onSave: () => void | Promise<void>;
};

type Props =
  | PolicyholderInlineProps
  | PolicyholderModalProps
  | InsuredInlineProps
  | InsuredModalProps;

export const PolicyholderFormAccident: FC<Props> = (props) => {
  // 1. Ветка для policyholderInline
  if (props.displayMode === "policyholderInline") {
    return (
      <CardLayout
        title="Страхователь"
        avatarSlot={<AvatarArm size="46" src={ASSETS.PRODUCTS.SHIELD} />}
      >
        <PolicyholderForm isRead />
      </CardLayout>
    );
  }

  // 2. Ветка для policyholderModal
  if (props.displayMode === "policyholderModal") {
    return (
      <CardLayout
        title="Страхователь"
        avatarSlot={<AvatarArm size="46" src={ASSETS.PRODUCTS.SHIELD} />}
      >
        <PolicyholderForm isRead />
      </CardLayout>
    );
  }

  // 3. Ветка для insuredInline
  if (props.displayMode === "insuredInline") {
    return (
      <InsuredPerson slot={<PolicyholderForm isRead isInsuredVisible />} />
    );
  }

  // 4. Ветка для insuredModal
  if (props.displayMode === "insuredModal") {
    // Теперь TypeScript точно знает, что здесь есть prefix и onSave.
    // Мы можем безопасно деструктурировать их прямо здесь.
    const { prefix, onSave, ...rest } = props;

    return (
      <PolicyholderModal
        prefix={prefix}
        // Обратите внимание: я убрал дубликат slot, который был на вашем скриншоте
        slot={<PolicyholderForm isInsuredVisible />}
        showInsuredBadge={rest === undefined} // Если rest пустой, как было задумано
        title="Страхователь"
        dataTestId="modal-policyholder"
        onSave={onSave}
        {...rest}
      />
    );
  }

  // Хорошей практикой считается возвращать null, если ни одно условие не совпало,
  // хотя в данном случае TypeScript гарантирует, что displayMode всегда один из четырех.
  return null;
};