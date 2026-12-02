export const PolicyholderFormAccident: FC<Props> = ({ displayMode, ...rest }) => {
  // 1. Создаем объект-мапу
  const renderMap = {
    // Оборачиваем в карточку
    inline: () => (
      <CardLayout
        title="Страхователь"
        avatarSlot={<AvatarMrm size="46" src={ASSETS.PRODUCTS.SHIELD} />}
      >
        <PolicyholderForm isRead />
      </CardLayout>
    ),

    // Тоже оборачиваем в карточку
    modal: () => (
      <CardLayout
        title="Страхователь"
        avatarSlot={<AvatarMrm size="46" src={ASSETS.PRODUCTS.SHIELD} />}
      >
        <PolicyholderModal slot={<PolicyholderForm />} {...rest} />
      </CardLayout>
    ),

    // Без карточки, просто форма
    insuredInline: () => <PolicyholderForm isRead />,

    // Без карточки, просто модалка
    insuredModal: () => <PolicyholderModal slot={<PolicyholderForm />} {...rest} />,
  };

  // 2. Достаем нужную функцию по ключу и вызываем её
  const renderContent = renderMap[displayMode];

  // 3. Если вдруг пришел неизвестный тип (на всякий случай)
  return renderContent ? renderContent() : null;
};