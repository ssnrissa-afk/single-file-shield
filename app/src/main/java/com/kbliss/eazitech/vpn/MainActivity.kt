package com.kbliss.eazitech.vpn

import android.app.*
import android.content.Context
import android.content.Intent
import android.net.VpnService
import android.os.*
import android.widget.*
import androidx.appcompat.app.AppCompatActivity
import java.io.FileInputStream
import java.io.FileOutputStream
import java.net.InetSocketAddress
import java.net.Socket
import java.util.concurrent.atomic.AtomicBoolean

private const val PROXY_HOST = "YOUR_SERVER_IP"
private const val PROXY_PORT = 1080
private const val VPN_ADDRESS = "10.0.0.2"
private const val VPN_PREFIX = 24
private const val DNS_SERVER = "8.8.8.8"

private const val CHANNEL_ID = "kbliss_vpn"
private const val NOTIF_ID = 1001

class MainActivity : AppCompatActivity() {

    private lateinit var status: TextView
    private lateinit var toggle: Button
    private var connected = false

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(60, 120, 60, 60)
        }

        status = TextView(this).apply {
            text = "K.BlissEaziTecH VPN
Disconnected"
            textSize = 20f
        }

        toggle = Button(this).apply {
            text = "CONNECT"
            setOnClickListener { toggleVpn() }
        }

        layout.addView(status)
        layout.addView(toggle)

        setContentView(layout)
    }

    private fun toggleVpn() {
        if (!connected) {
            val intent = VpnService.prepare(this)
            if (intent != null) {
                startActivityForResult(intent, 1)
            } else {
                startVpn()
            }
        } else {
            stopService(Intent(this, KBlissVpnService::class.java))
            connected = false
            status.text = "K.BlissEaziTecH VPN
Disconnected"
            toggle.text = "CONNECT"
        }
    }

    private fun startVpn() {
        startService(Intent(this, KBlissVpnService::class.java))
        connected = true
        status.text = "K.BlissEaziTecH VPN
Connected"
        toggle.text = "DISCONNECT"
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        if (resultCode == RESULT_OK) startVpn()
        super.onActivityResult(requestCode, resultCode, data)
    }
}

class KBlissVpnService : VpnService() {

    private var vpnInterface: ParcelFileDescriptor? = null
    private val running = AtomicBoolean(false)

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (!running.get()) {
            running.set(true)
            createNotificationChannel()
            startForeground(NOTIF_ID, buildNotification())
            startVpn()
        }
        return START_STICKY
    }

    override fun onDestroy() {
        running.set(false)
        vpnInterface?.close()
        super.onDestroy()
    }

    private fun startVpn() {
        vpnInterface = Builder()
            .setSession("K.BlissEaziTecH")
            .addAddress(VPN_ADDRESS, VPN_PREFIX)
            .addRoute("0.0.0.0", 0)
            .addDnsServer(DNS_SERVER)
            .establish()

        vpnInterface?.fileDescriptor?.let {
            Thread { tunnelLoop(it) }.start()
        }
    }

    private fun tunnelLoop(fd: java.io.FileDescriptor) {
        val input = FileInputStream(fd)
        val output = FileOutputStream(fd)

        val socket = Socket()

        try {
            protect(socket)
            socket.connect(InetSocketAddress(PROXY_HOST, PROXY_PORT), 10000)

            val proxyIn = socket.getInputStream()
            val proxyOut = socket.getOutputStream()

            Thread {
                val buffer = ByteArray(32767)
                while (running.get()) {
                    val len = input.read(buffer)
                    if (len > 0) {
                        proxyOut.write(buffer, 0, len)
                        proxyOut.flush()
                    }
                }
            }.start()

            val buffer = ByteArray(32767)
            while (running.get()) {
                val len = proxyIn.read(buffer)
                if (len > 0) {
                    output.write(buffer, 0, len)
                    output.flush()
                }
            }

        } catch (e: Exception) {
            stopSelf()
        } finally {
            socket.close()
        }
    }

    private fun buildNotification(): Notification {
        val intent = PendingIntent.getActivity(
            this, 0,
            Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_IMMUTABLE
        )

        return Notification.Builder(this, CHANNEL_ID)
            .setContentTitle("K.BlissEaziTecH VPN")
            .setContentText("VPN Active")
            .setSmallIcon(android.R.drawable.ic_lock_lock)
            .setContentIntent(intent)
            .build()
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "VPN",
                NotificationManager.IMPORTANCE_LOW
            )

            val manager =
                getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

            manager.createNotificationChannel(channel)
        }
    }
}