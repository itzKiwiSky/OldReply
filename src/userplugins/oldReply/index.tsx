import { addMessagePreSendListener, removeMessagePreSendListener } from "@api/MessageEvents";
import { definePluginSettings } from "@api/Settings";
import definePlugin, { OptionType } from "@utils/types";
import { FluxDispatcher, MessageStore, UserStore } from "@webpack/common";
import { sendMessage } from "@utils/discord";

const settings = definePluginSettings({
    mention: {
        type: OptionType.BOOLEAN,
        description: "Mention (@) the author",
        default: true
    },
    maxLength: {
        type: OptionType.NUMBER,
        description: "Tamanho máximo do trecho citado",
        default: 100
    }
});

const preSend = (channelId: string, msg: any, options: any) => {
    const ref = options?.messageReference;
    if (!ref) return;

    const original = MessageStore.getMessage(ref.channel_id ?? channelId, ref.message_id);
    if (!original) return;

    // text transformations //
    let text: string = (original.content ?? "").split("\n")[0];
    if (!text) text = "*file or embed*";

    // remove the rest of the text if passes some threshold //
    if (text.length > settings.store.maxLength)
        text = text.slice(0, settings.store.maxLength) + "…";

    // kill @everyone e @here no quote
    text = text
        .replace(/@everyone/g, "@\u200beveryone")
        .replace(/@here/g, "@\u200bhere");

    const author = settings.store.mention
        ? `<@${original.author.id}>`
        : `@${original.author.username}`;

    // send message without ref, no native reply //
    sendMessage(channelId, {
        ...msg,
        content: `> ${author} | ${text}\n${msg.content}`
    }, {
        allowedMentions: {
            parse: ["users"], // sem "everyone"  
            repliedUser: false
        }
    });

    FluxDispatcher.dispatch({ type: "DELETE_PENDING_REPLY", channelId });
    FluxDispatcher.dispatch({ type: "DRAFT_CLEAR", channelId, draftType: 0 });

    return { cancel: true };
};

// plugin stuff //
export default definePlugin({
    name: "OldReply",
    description: "Allow the old text based reply",
    authors: [{ name: "ChokitoSnow_", id: 0n }],
    settings,

    start() {
        addMessagePreSendListener(preSend);
    },

    stop() {
        removeMessagePreSendListener(preSend);
    }
});
