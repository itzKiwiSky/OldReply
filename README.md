# OldReply

Plugin for [Equicord](https://github.com/Equicord/Equicord) that removes the new reply system and replace for the old text based reply.

# Why?

Based on a post from MrPowerGamerBR (Loritta's Owner) called "[Be Paranoid](https://mrpowergamerbr.com/br/blog/2025-09-26-be-paranoid)" (Is in brazillian portuguese btw), he explains that his account got banned from the platform, because of messages he sent that on the era wasn't a problem, but now is. The idea behind requesting back the old reply system is, now the messages have contexts. 

It mentions the user you are replying, and keeps the original message above with `> `. Here's a example:

![alt text](assets/image.png)

# Installation

Check if you have installed<br>
- [x] Git
- [x] NodeJS

1. Clone the [Equicord](https://github.com/Equicord/Equicord) repo.
2. Copy the folder `OldReply` to `src/userplugins/`
3. Run command `pnpm build` and `pnpm inject`
4. Go to the plugins page and enable the plugin
    - Settings > Equicord > Plugins >