# Android schema delta 232 → 234

Source: TelegramMessenger/Telegram-Android @ 5fc363df8fdccbe9bf636a4be1a958c2832f3cd5, `TMessagesProj_AppTests/tlscheme/{232,234}.json`. Compared constructor IDs (normalized unsigned), ordered fields and result types. This is an Android schema comparison, NOT a comparison against generated server codecs. No runtime support inferred.

## methods

859 → 878

### added (19)

- `aicompose.setChatStyle`
- `messages.editInlineBotMessageWidgetData`
- `messages.editMessageWidgetData`
- `messages.editWidgetData`
- `messages.getBotWidgetQueryAnswer`
- `messages.getTranscriptionLangs`
- `messages.getTranscriptionModels`
- `messages.getWidgetPublicData`
- `messages.inviteUsersToBot`
- `messages.setBotWidgetQueryAnswer`
- `messages.transcribeAudioFile`
- `payments.acceptStarGiftOnchainOffer`
- `payments.buyStarGiftOnchain`
- `payments.cancelStarGiftOnchainOffer`
- `payments.cancelStarGiftOnchainSale`
- `payments.declineStarGiftOnchainOffer`
- `payments.sendStarGiftOnchainOffer`
- `payments.updateStarGiftOnchainPrice`
- `payments.withdrawStarsRevenueToWallet`

### removed (0)

None

### changed (3)

- `channels.toggleForum`
- `messages.getForumTopics`
- `payments.getResaleStarGifts`

## constructors

1720 → 1757

### added (37)

- `botInlineMessageWidget`
- `inputAiComposeStyle`
- `inputBotInlineMessageWidget`
- `inputBotInlineMessageWidgetId`
- `inputMediaWidget`
- `inputMediaWidgetId`
- `messageActionBotInvite`
- `messageActionStarGiftOnchainOffer`
- `messageMediaWidget`
- `messages.botWidgetQueryAnswer`
- `messages.widgetPublicData`
- `messages.widgetPublicDataNotModified`
- `payments.starGiftOnchainFixedSalePayload`
- `payments.starGiftOnchainOfferTx`
- `payments.starGiftOnchainOfferTxInitState`
- `payments.starGiftOnchainOfferTxMessage`
- `payments.starGiftOnchainSalePayload`
- `transcriptionModel`
- `updateBotWidgetCopyQuery`
- `updateBotWidgetQuery`
- `updateEditForumTopic`
- `updateInlineBotWidgetQuery`
- `updateMessageWidgetData`
- `updateTranscribedAudioFile`
- `userWallet`
- `walletOnchainGiftActionBuy`
- `walletOnchainGiftActionChangePrice`
- `walletOnchainGiftActionDelist`
- `walletOnchainGiftActionOfferAccept`
- `walletOnchainGiftActionOfferCancel`
- `walletOnchainGiftActionOfferCreate`
- `walletOnchainGiftActionOfferDecline`
- `walletOnchainGiftActionOfferExpire`
- `walletTransactionPeerOnchainGift`
- `widgetQueryTypeData`
- `widgetQueryTypeSentTransaction`
- `widgetQueryTypeSignData`

### removed (0)

None

### changed (20)

- `channel`
- `communityFull`
- `config`
- `draftMessage`
- `draftMessageEmpty`
- `messageActionGramTransfer`
- `messages.dialogs`
- `messages.dialogsSlice`
- `messages.forumTopics`
- `messages.peerDialogs`
- `pageBlockBlockquoteBlocks`
- `peerSettings`
- `starGiftUnique`
- `updateChannelTooLong`
- `updates.channelDifference`
- `updates.channelDifferenceTooLong`
- `updates.difference`
- `updates.differenceSlice`
- `user`
- `walletTransaction`
