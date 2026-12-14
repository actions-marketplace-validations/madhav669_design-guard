package com.example.ui

import androidx.compose.material.Button
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

@Composable
fun CardScreen() {
  val pad = 16.dp
  Image(painter = hero, contentDescription = null)
  Button(onClick = {}) {
    Text(color = Color(0xFF3B82F6))
  }
}
