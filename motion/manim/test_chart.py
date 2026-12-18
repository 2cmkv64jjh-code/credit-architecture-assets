from manim import *
config.pixel_width, config.pixel_height = 1080, 1920
config.frame_height = 16; config.frame_width = 9
config.background_color = "#0B0F1A"
LIME = "#C6FF3D"

class UtilizationTest(Scene):
    def construct(self):
        title = Text("Utilization test", font_size=56, color=WHITE, weight=BOLD).to_edge(UP, buff=1.2)
        ax = Axes(x_range=[0, 4, 1], y_range=[0, 100, 25], x_length=7, y_length=8,
                  axis_config={"color": GREY_B}, tips=False).shift(DOWN * 0.5)
        vals = [90, 50, 30, 9]
        bars = VGroup(*[Rectangle(width=1.1, height=ax.y_axis.unit_size * v, fill_color=LIME,
                        fill_opacity=0.9, stroke_width=0).move_to(ax.c2p(i + 0.5, 0), aligned_edge=DOWN)
                        for i, v in enumerate(vals)])
        labels = VGroup(*[Text(f"{v}%", font_size=34, color=WHITE).next_to(b, UP, buff=0.15) for v, b in zip(vals, bars)])
        self.play(FadeIn(title), Create(ax), run_time=1)
        self.play(LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.25), run_time=2)
        self.play(FadeIn(labels), run_time=0.7)
        self.wait(1.3)
