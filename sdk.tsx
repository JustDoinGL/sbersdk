export const PolicyholderFormAccident: FC<Props> = ({ displayMode, ...rest }) => {
  switch (displayMode) {
    // 1. Обычная модалка
    case "modal":
      return <PolicyholderModal slot={<PolicyholderForm />} {...rest} />;

    // 2. Модалка для застрахованного (insuredModal)
    case "insuredModal":
      return (
        <PolicyholderModal 
          slot={<PolicyholderForm {...rest} />} 
          // возможно, здесь нужны другие пропсы для модалки
        />
      );

    // 3. Инлайн форма в карточке (insuredInline)
    case "insuredInline":
      return (
        <CardLayout
          title="Страхователь"
          avatarSlot={<AvatarMrm size="4K" src={ASSETS.PRODUCTS_SHIELD} />}
        >
          <PolicyholderForm {...rest} />
        </CardLayout>
      );

    // 4. Обычная инлайн форма (inline)
    case "inline":
      return (
        <CardLayout
          title="Страхователь"
          avatarSlot={<AvatarMrm size="4K" src={ASSETS.PRODUCTS_SHIELD} />}
        >
          {/* Здесь может быть другой контент или другие пропсы */}
          <PolicyholderForm {...rest} />
        </CardLayout>
      );

    // На всякий случай, если пришел неизвестный тип
    default:
      return null;
  }
};