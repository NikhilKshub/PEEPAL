extends Area2D

@export var memory_id: int = 1

func _on_capsule_input_event(_viewport: Viewport, event: InputEvent, _shape_idx: int) -> void:
	if event is InputEventMouseButton:
		if event.button_index == MOUSE_BUTTON_LEFT and event.pressed:
			if OS.has_feature("web"):
				var window = JavaScriptBridge.get_interface("window")
				window.parent.onMemoryClicked(memory_id)
