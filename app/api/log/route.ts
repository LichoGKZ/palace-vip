import { NextRequest, NextResponse } from 'next/server'

const WEBHOOKS = {
  visita:
    'https://discord.com/api/webhooks/1577744051778621561/p8Jqes5ngUjcGyKKEq4dM5oE8E0XK-rh567VzdS6Jx_65cSBk0RHT7SKzBZSZyWS1WI4',

  preview:
    'https://discord.com/api/webhooks/1509394718713319495/FxoDmuCvRW4B8CnGdkSmFRYNl44v-9nSSnlCKxCAYE2RGdU2YUrTJy2pzss8eKsX42rs',

  checkout:
    'https://discord.com/api/webhooks/1577744149061574827/jlqx6ivQl0JVlNMO9LmnYxs_JI3ygHZ8P21g3fvWAnRL7AKRV97zefMUevjilhcLTv2p',

  pago:
    'https://discord.com/api/webhooks/1577744208566157407/30cEhiTj35-ErqlvcxDO1TBnqU4kh0bQ-cdQN5q8zLUEZEU6QeOMmiMQMA-KVHz3PctS',

  purchase:
    'https://discord.com/api/webhooks/1577744255613534398/Xd5W_5kvBwcPcqbcv0H2-4ABzo9_vt1LQvHjEFkfskAW-Lnos_hT1NQ4ThnwGTrvACj8',

  errore:
    'https://discord.com/api/webhooks/1509395176186052752/Bn-kmnL244-5qvi3n5Ms2vgFv5hDF9P99FcVeH72T8QgXK4ywxiToEtxy7zZL07XmuUV',
}

const COLORS: any = {
  visita: 5814783,
  preview: 15844367,
  checkout: 16753920,
  pago: 5763719,
  purchase: 3066993,
  error: 15548997,
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const {
      type,
      email,
      channel,
      eventId,
      userAgent,
      language,
      platform,
      screen,
      timezone,
      url,
      referrer,
    } = body

    const ip =
      req.headers.get('x-forwarded-for') ||
      req.headers.get('cf-connecting-ip') ||
      'unknown'

    const embed = {
      title: `📡 Nuevo evento: ${type}`,
      color: COLORS[type] || 16777215,

      fields: [
        {
          name: '🌍 URL',
          value: url || 'unknown',
          inline: false,
        },

        {
          name: '📌 Referrer',
          value: referrer || 'direct',
          inline: false,
        },

        {
          name: '📧 Email',
          value:
            typeof email === 'string' && email.trim()
              ? email.trim().toLowerCase().slice(0, 254)
              : 'no-email',
          inline: true,
        },

        {
          name: '🧠 Canal',
          value: channel || 'none',
          inline: true,
        },

        {
          name: '🆔 Event ID',
          value: eventId || 'none',
          inline: false,
        },

        {
          name: '🌐 IP',
          value: ip,
          inline: true,
        },

        {
          name: '💻 Plataforma',
          value: platform || 'unknown',
          inline: true,
        },

        {
          name: '🖥 Resolución',
          value: screen || 'unknown',
          inline: true,
        },

        {
          name: '🗣 Idioma',
          value: language || 'unknown',
          inline: true,
        },

        {
          name: '⏰ Timezone',
          value: timezone || 'unknown',
          inline: true,
        },

        {
          name: '📱 User Agent',
          value: userAgent?.slice(0, 1000) || 'unknown',
          inline: false,
        },
      ],

      timestamp: new Date().toISOString(),

      footer: {
        text: 'PALACE TRACKING SYSTEM',
      },
    }

    let webhook = WEBHOOKS.visita

    if (type === 'preview') webhook = WEBHOOKS.preview
    if (type === 'checkout') webhook = WEBHOOKS.checkout
    if (type === 'pago') webhook = WEBHOOKS.pago
    if (type === 'purchase') webhook = WEBHOOKS.purchase
    if (type === 'error') webhook = WEBHOOKS.errore

    await fetch(webhook, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        embeds: [embed],
      }),
    })

    return NextResponse.json({
      success: true,
    })
  } catch (err: any) {
    console.error(err)

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    )
  }
}
