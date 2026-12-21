@file:androidx.annotation.OptIn(androidx.media3.common.util.UnstableApi::class)

package com.babekilla.aimusicclub

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.media3.common.MediaItem
import androidx.media3.common.Player
import androidx.media3.common.PlaybackException
import androidx.media3.exoplayer.ExoPlayer

private val Gold = Color(0xFFFFDD67)
private val Ink = Color(0xFF131221)
private val Surface = Color(0xFF222038)
private val Soft = Color(0xFFD6D1EA)
private const val Album = "2KJqbQn11sOF6QqHg5C5sv"
private data class Clip(val title: String, val id: String)
private val clips = listOf(
    Clip("Killa Night", "hxQdRUA-g3g"),
    Clip("Killa Night · Neon Cut", "bQoQcOyO2o8"),
    Clip("NO SLEEP Vol. 1", "loQjk3SvX8M"),
    Clip("French Gospel Reggae", "fko2e61pv_4")
)

class MainActivity : ComponentActivity() {
    private lateinit var player: ExoPlayer
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        player = ExoPlayer.Builder(this).build()
        val prefs = getSharedPreferences("club", MODE_PRIVATE)
        setContent {
            var english by remember { mutableStateOf(prefs.getBoolean("english", false)) }
            MaterialTheme(colorScheme = darkColorScheme(primary = Gold, onPrimary = Ink, background = Ink, surface = Surface, onSurface = Color.White)) {
                Club(english, { english = !english; prefs.edit().putBoolean("english", english).apply() }, player)
            }
        }
    }
    override fun onStop() { super.onStop(); player.pause() }
    override fun onDestroy() { player.release(); super.onDestroy() }
}

@Composable private fun Club(en: Boolean, flip: () -> Unit, player: ExoPlayer) {
    val context = LocalContext.current
    var tab by remember { mutableIntStateOf(0) }
    var selected by remember { mutableStateOf<Clip?>(null) }
    var spotify by remember { mutableStateOf(false) }
    var localTrack by remember { mutableStateOf(false) }
    var playing by remember { mutableStateOf(player.isPlaying) }

    fun open(url: String) {
        try { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) }
        catch (_: android.content.ActivityNotFoundException) {
            Toast.makeText(context, if(en) "No app can open this link." else "Aucune appli ne peut ouvrir ce lien.", Toast.LENGTH_SHORT).show()
        }
    }

    DisposableEffect(player, en) {
        val l = object : Player.Listener {
            override fun onIsPlayingChanged(isPlaying: Boolean) { playing = isPlaying }
            override fun onPlayerError(error: PlaybackException) {
                Toast.makeText(context, if(en) "This audio file could not be played." else "Impossible de lire ce fichier audio.", Toast.LENGTH_SHORT).show()
            }
        }
        player.addListener(l)
        onDispose { player.removeListener(l) }
    }

    val pick = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            spotify = false
            selected = null
            player.setMediaItem(MediaItem.fromUri(uri))
            player.prepare()
            player.play()
            localTrack = true
        }
    }

    Scaffold(containerColor=Ink, bottomBar={
        NavigationBar(containerColor=Surface) {
            NavigationBarItem(selected=tab==0, onClick={tab=0;selected=null}, icon={Text("♫")}, label={Text(if(en) "Music" else "Musique")})
            NavigationBarItem(selected=tab==1, onClick={tab=1;spotify=false;player.pause()}, icon={Text("▶")}, label={Text(if(en) "Videos" else "Vidéos")})
        }
    }) { pad ->
        Column(Modifier.fillMaxSize().padding(pad).verticalScroll(rememberScrollState()).padding(18.dp), verticalArrangement=Arrangement.spacedBy(14.dp)) {
            Row(Modifier.fillMaxWidth(), horizontalArrangement=Arrangement.SpaceBetween) {
                Column {
                    Text("BABE KILLA", fontSize=22.sp, fontWeight=FontWeight.Black, letterSpacing=2.sp)
                    Text("AI MUSIC CLUB", color=Gold, fontSize=11.sp, letterSpacing=2.sp)
                }
                OutlinedButton(onClick=flip) { Text(if(en) "FR" else "EN") }
            }
            if(tab==0) {
                Column(Modifier.fillMaxWidth().background(Brush.linearGradient(listOf(Color(0xFF30235D), Color(0xFF642653))), RoundedCornerShape(24.dp)).padding(22.dp), verticalArrangement=Arrangement.spacedBy(10.dp)) {
                    Text(if(en) "FEATURED RELEASE" else "À ÉCOUTER", color=Gold, fontSize=12.sp, letterSpacing=2.sp)
                    Text("PLAYER 1", fontSize=51.sp, fontWeight=FontWeight.Black)
                    Text("Babe Killa × Lollipop Queen", color=Soft)
                    Button(onClick={open("https://open.spotify.com/album/$Album")}) { Text(if(en) "Listen on Spotify" else "Écouter sur Spotify") }
                    OutlinedButton(onClick={player.pause();spotify=!spotify}) { Text(if(spotify) { if(en) "Hide player" else "Masquer le lecteur" } else { if(en) "Open Spotify player" else "Afficher le lecteur Spotify" }) }
                }
                if(spotify) Embed("https://open.spotify.com/embed/album/$Album", "Spotify", 352)
                ClubLink("The After Dark Party Album", if(en) "Choose a streaming service" else "Choisir une plateforme") { open("https://distrokid.com/hyperfollow/babekilla/babe-killa-the-after-dark-party-album/") }
                ClubLink("VIRUS", if(en) "Choose a streaming service" else "Choisir une plateforme") { open("https://distrokid.com/hyperfollow/babekilla/virus/") }
                ClubLink(if(en) "Play an audio file" else "Lire un fichier audio", if(en) "Choose a file on your device" else "Choisir un fichier sur ton appareil") { pick.launch(arrayOf("audio/*")) }
                if(localTrack) OutlinedButton(onClick={if(playing)player.pause() else player.play()}) { Text(if(playing) "Pause" else if(en) "Play" else "Lecture") }
            } else {
                Text("BABE KILLA TV", fontSize=28.sp, fontWeight=FontWeight.Black)
                selected?.let { clip ->
                    key(clip.id) { Embed("https://www.youtube-nocookie.com/embed/${clip.id}", clip.title, 250) }
                    OutlinedButton(onClick={open("https://youtu.be/${clip.id}")}) { Text(if(en) "Open in YouTube ↗" else "Ouvrir dans YouTube ↗") }
                }
                clips.forEach { clip -> ClubLink(clip.title, if(en) "Watch" else "Regarder") { selected=clip } }
                ClubLink("DJ Mixes", "YouTube") { open("https://www.youtube.com/playlist?list=PLSkTYgdbi28w") }
                ClubLink("Shorts", "YouTube") { open("https://www.youtube.com/playlist?list=PLegh_fQvX878") }
            }
        }
    }
}

@Composable private fun ClubLink(title: String, subtitle: String, click: () -> Unit) {
    Card(onClick=click, modifier=Modifier.fillMaxWidth(), colors=CardDefaults.cardColors(containerColor=Surface)) {
        Column(Modifier.padding(16.dp)) {
            Text(title,fontWeight=FontWeight.Bold,color=Color.White)
            Text(subtitle,color=Soft,fontSize=13.sp)
        }
    }
}

@Composable private fun Embed(url: String, title: String, height: Int) {
    AndroidView(modifier=Modifier.fillMaxWidth().height(height.dp), factory={ context ->
        WebView(context).apply {
            contentDescription = title
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            settings.mediaPlaybackRequiresUserGesture = true
            setBackgroundColor(android.graphics.Color.BLACK)
            webViewClient = object : WebViewClient() {
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    if (!request.isForMainFrame) return false
                    return request.url.scheme != "https" || request.url.host !in setOf("open.spotify.com", "www.youtube-nocookie.com")
                }
            }
            // Only the fixed provider URLs in this source are used. No user input is put in the HTML.
            loadDataWithBaseURL("https://com.babekilla.aimusicclub/", """<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;background:black"><iframe src="$url" title="Media player" width="100%" height="$height" style="border:0" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe></body></html>""", "text/html", "UTF-8", null)
        }
    }, onRelease={ view -> view.stopLoading(); view.destroy() })
}
