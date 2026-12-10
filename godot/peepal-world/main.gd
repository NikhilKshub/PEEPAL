
extends Node2D

var receive_callback

func _ready() -> void:
	if OS.has_feature("web"):
		receive_callback = JavaScriptBridge.create_callback(_on_page_message)
		var window = JavaScriptBridge.get_interface("window")
		window.godotReceive = receive_callback
		window.parent.gameIsReady()

func _on_page_message(args: Array) -> void:
	var items = JSON.parse_string(args[0])
	print(items.size())
