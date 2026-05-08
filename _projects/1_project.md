---
layout: page
title: Photonic Passive Devices Designed by CMA-ES
description: 進化戦略を用いた光受動素子の設計
img: assets/img/project1-0.jpg
importance: 1
category: Research
related_publications: true
---

As Photonic Integrated Circuits (PICs) increase in scale, improving the performance of passive components—such as grating couplers, bends, and optical couplers—has become just as critical as advancing active devices like modulators and photodetectors.
In general, passive optical components are required to be both low-loss and compact. 
However, since these requirements typically exist in a trade-off relationship, sophisticated design techniques are necessary to satisfy both simultaneously. 
To address this, I am designing compact, low-loss passive components using a powerful optimization algorithm called CMA-ES (Covariance Matrix Adaptation Evolution Strategy), a type of evolutionary strategy {% cite MIYATAKE_2020_JJAP MIYATAKE_2023_OE MIYATAKE_2024_JJAP%}.

Key words:
Photonic Device Design, Shape Optimization, CMA-ES

光集積回路（PIC: Photonic Integrated Circuits）の大規模化に伴い、光変調器や受光器などの能動素子だけではなく、グレーティングカプラや曲げ導波路、光カプラなどの受動素子の性能を向上させることが重要になっています。
一般的に光受動素子には、光の損失が小さいことと、小型であることが求められますが、これらはトレードオフの関係にあるため、両方を同時に満たすためには優れた設計が必要になります。
そこで、進化戦略の一種であるCMA-ES（Covariance Matrix Adaptation Evolution Strategy）という強力な最適化アルゴリズムを用いて、小型かつ低損失な光受動素子の設計を行っています {% cite MIYATAKE_2020_JJAP MIYATAKE_2023_OE MIYATAKE_2024_JJAP%}。

キーワード：
光デバイス設計, 形状最適化, 共分散行列適応進化戦略


<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/project1-1.jpg" title="example image" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Overview of CMA-ES optimization and the resulting designs for a grating coupler, S-bend, and 2×2 coupler.
</div>