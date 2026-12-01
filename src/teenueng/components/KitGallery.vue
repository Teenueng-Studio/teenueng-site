<script setup lang="ts">
import { ref } from 'vue'
import Button from './kit/Button.vue'
import ButtonGroup from './kit/ButtonGroup.vue'
import CopyBar from './kit/CopyBar.vue'
import Input from './kit/Input.vue'
import Textarea from './kit/Textarea.vue'
import Field from './kit/Field.vue'
import Checkbox from './kit/Checkbox.vue'
import RadioGroup from './kit/RadioGroup.vue'
import Toggle from './kit/Toggle.vue'
import Switch from './kit/Switch.vue'
import Badge from './kit/Badge.vue'
import Chip from './kit/Chip.vue'
import Avatar from './kit/Avatar.vue'
import AvatarGroup from './kit/AvatarGroup.vue'
import Kbd from './kit/Kbd.vue'
import Tooltip from './kit/Tooltip.vue'
import Separator from './kit/Separator.vue'
import Skeleton from './kit/Skeleton.vue'
import Spinner from './kit/Spinner.vue'
import ProgressBar from './kit/ProgressBar.vue'
import SectionHeader from './kit/SectionHeader.vue'
import CardBase from './kit/CardBase.vue'
import Panel from './kit/Panel.vue'
import KpiCard from './kit/KpiCard.vue'
import StatCards from './kit/StatCards.vue'
import BarChart from './kit/BarChart.vue'
import DataTable from './kit/DataTable.vue'
import Tabs from './kit/Tabs.vue'
import Breadcrumb from './kit/Breadcrumb.vue'
import Pagination from './kit/Pagination.vue'
import Accordion from './kit/Accordion.vue'
import Alert from './kit/Alert.vue'
import EmptyState from './kit/EmptyState.vue'
import Toast from './kit/Toast.vue'

const tab = ref('buttons')
const acc = ref<string[]>(['a1'])
const plan = ref('pro')
const notify = ref(true)
const autosync = ref(true)
const agree = ref(true)
const page = ref(2)
const toastOpen = ref(false)
const caption = ref('Calm tools for content teams.')
const bio = ref('')

const tabs = [
  { id: 'buttons', label: 'Buttons' },
  { id: 'forms', label: 'Forms', badge: 7 },
  { id: 'data', label: 'Data' },
  { id: 'locked', label: 'Locked', disabled: true },
]

const posts = ref([
  { id: 1, topic: 'Songkran campaign', pillar: 'Seasonal', status: 'Done' },
  { id: 2, topic: 'New menu teaser', pillar: 'Product', status: 'Design' },
  { id: 3, topic: 'Behind the beans', pillar: 'Story', status: 'Dev' },
  { id: 4, topic: 'Loyalty programme', pillar: 'Promo', status: 'Draft' },
])

const columns = [
  { key: 'topic', label: 'Topic', sortable: true },
  { key: 'pillar', label: 'Pillar', sortable: true },
  { key: 'status', label: 'Status' },
]

const lastRow = ref('none yet')
</script>

<template>
  <div class="gal">
    <section id="actions" class="gal-section">
      <SectionHeader title="Buttons & actions" eyebrow="01" />
      <div class="gal-grid">
        <div class="gitem">
          <div class="demo-row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>
          <span class="gcap">Button · variants</span>
        </div>
        <div class="gitem">
          <div class="demo-row">
            <Button size="sm">Small</Button>
            <Button>Default</Button>
            <Button size="lg">Large</Button>
          </div>
          <span class="gcap">Button · sizes</span>
        </div>
        <div class="gitem">
          <div class="demo-row">
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
            <Button href="#actions">Link</Button>
          </div>
          <span class="gcap">Button · states + href</span>
        </div>
        <div class="gitem">
          <ButtonGroup>
            <Button variant="secondary">Day</Button>
            <Button variant="secondary">Week</Button>
            <Button variant="secondary">Month</Button>
          </ButtonGroup>
          <span class="gcap">ButtonGroup</span>
        </div>
        <div class="gitem span-2">
          <CopyBar text="Launch day caption + CTA + tags, assembled." />
          <span class="gcap">CopyBar</span>
        </div>
      </div>
    </section>

    <section id="forms" class="gal-section">
      <SectionHeader title="Forms" eyebrow="02" />
      <div class="gal-grid">
        <div class="gitem">
          <div class="demo-stack">
            <Input v-model="caption" placeholder="Plain text" />
            <Input size="sm" placeholder="Small" />
            <Input placeholder="Invalid" invalid />
          </div>
          <span class="gcap">Input · sizes + invalid</span>
        </div>
        <div class="gitem">
          <Textarea v-model="bio" rows="3" placeholder="Short bio" />
          <span class="gcap">Textarea</span>
        </div>
        <div class="gitem">
          <Field label="Workspace" hint="Lowercase, no spaces." required html-for="gal-ws">
            <Input id="gal-ws" placeholder="studio" />
          </Field>
          <span class="gcap">Field + Label</span>
        </div>
        <div class="gitem">
          <div class="demo-row">
            <Checkbox v-model="agree" label="Publish now" />
            <Checkbox :model-value="false" indeterminate label="Partial" />
          </div>
          <span class="gcap">Checkbox</span>
        </div>
        <div class="gitem">
          <RadioGroup v-model="plan" name="gal-plan" direction="row" :options="[
            { value: 'free', label: 'Free' },
            { value: 'pro', label: 'Pro' },
            { value: 'team', label: 'Team', disabled: true },
          ]" />
          <span class="gcap">RadioGroup · {{ plan }}</span>
        </div>
        <div class="gitem">
          <div class="demo-row">
            <Toggle v-model="notify">Notify</Toggle>
            <Toggle size="sm" :model-value="true">Small on</Toggle>
            <Switch v-model="autosync" label="Auto-sync" />
          </div>
          <span class="gcap">Toggle · Switch</span>
        </div>
      </div>
    </section>

    <section id="display" class="gal-section">
      <SectionHeader title="Display" eyebrow="03" />
      <div class="gal-grid">
        <div class="gitem">
          <div class="demo-row">
            <Badge>Neutral</Badge>
            <Badge variant="solid">Solid</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge dot>Dot</Badge>
          </div>
          <span class="gcap">Badge</span>
        </div>
        <div class="gitem">
          <div class="demo-row">
            <Chip label="feature" />
            <Chip label="pro" dark />
          </div>
          <span class="gcap">Chip</span>
        </div>
        <div class="gitem">
          <div class="demo-row center">
            <Avatar label="P" />
            <Avatar label="K" more />
            <AvatarGroup :items="['P', 'K', 'M', 'A', 'T']" :max="3" />
          </div>
          <span class="gcap">Avatar · AvatarGroup</span>
        </div>
        <div class="gitem">
          <div class="demo-row center">
            <span>Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search</span>
            <Tooltip text="Hover hint"><Button variant="secondary" size="sm">Hover me</Button></Tooltip>
          </div>
          <span class="gcap">Kbd · Tooltip</span>
        </div>
        <div class="gitem">
          <Separator />
          <Separator label="or" />
          <span class="gcap">Separator</span>
        </div>
        <div class="gitem">
          <div class="demo-stack">
            <Skeleton />
            <Skeleton width="60%" />
            <Skeleton variant="block" />
          </div>
          <span class="gcap">Skeleton</span>
        </div>
        <div class="gitem">
          <div class="demo-row center">
            <Spinner />
            <Spinner :size="28" />
          </div>
          <span class="gcap">Spinner</span>
        </div>
        <div class="gitem">
          <div class="demo-stack">
            <ProgressBar :value="65" />
            <ProgressBar :value="30" />
          </div>
          <span class="gcap">ProgressBar</span>
        </div>
      </div>
    </section>

    <section id="cards" class="gal-section">
      <SectionHeader title="Cards & data" eyebrow="04" />
      <div class="gal-grid wide">
        <div class="gitem">
          <CardBase title="Pugu" meta="Productivity · Second brain" cover-label="Pg">
            Private AI secretary that turns daily life into a quest board.
          </CardBase>
          <span class="gcap">CardBase</span>
        </div>
        <div class="gitem">
          <Panel title="Workspace">
            Padded bordered box with optional header and footer slots.
            <template #footer><span class="muted">Footer slot</span></template>
          </Panel>
          <span class="gcap">Panel</span>
        </div>
        <div class="gitem">
          <KpiCard label="Scheduled posts" value="128" foot="+12% vs last month" />
          <span class="gcap">KpiCard</span>
        </div>
        <div class="gitem">
          <StatCards :items="[
            { label: 'Draft', value: 12 },
            { label: 'Design', value: 8 },
            { label: 'Done', value: 31 },
          ]" />
          <span class="gcap">StatCards</span>
        </div>
        <div class="gitem span-2">
          <BarChart :items="[
            { label: 'Mon', value: 4 },
            { label: 'Tue', value: 9 },
            { label: 'Wed', value: 6 },
            { label: 'Thu', value: 12 },
            { label: 'Fri', value: 7 },
          ]" />
          <span class="gcap">BarChart</span>
        </div>
        <div class="gitem span-2">
          <DataTable :columns="columns" :rows="posts" clickable @row-click="(r) => (lastRow = r.topic)">
            <template #cell-status="{ value }"><Badge>{{ value }}</Badge></template>
          </DataTable>
          <span class="gcap">DataTable · sortable + click ({{ lastRow }})</span>
        </div>
      </div>
    </section>

    <section id="nav" class="gal-section">
      <SectionHeader title="Navigation" eyebrow="05" />
      <div class="gal-grid wide">
        <div class="gitem span-2">
          <Tabs v-model="tab" :tabs="tabs" />
          <p class="muted">Active tab: {{ tab }}</p>
          <span class="gcap">Tabs · badge + disabled</span>
        </div>
        <div class="gitem">
          <Breadcrumb :items="[
            { label: 'Content', href: '#nav' },
            { label: 'Posts', href: '#nav' },
            { label: 'Songkran campaign' },
          ]" />
          <span class="gcap">Breadcrumb</span>
        </div>
        <div class="gitem">
          <Pagination v-model:current-page="page" :total-pages="5" />
          <span class="gcap">Pagination</span>
        </div>
        <div class="gitem span-2">
          <Accordion v-model="acc" :items="[
            { id: 'a1', title: 'What is Huuk?' },
            { id: 'a2', title: 'Billing & plans' },
          ]">
            <template #default="{ item }">
              <p class="muted">{{ item.id === 'a1' ? 'A content planning workspace for small teams.' : 'Free, Pro and Team tiers.' }}</p>
            </template>
          </Accordion>
          <span class="gcap">Accordion</span>
        </div>
      </div>
    </section>

    <section id="feedback" class="gal-section">
      <SectionHeader title="Feedback" eyebrow="06" />
      <div class="gal-grid">
        <div class="gitem span-2">
          <div class="demo-stack">
            <Alert title="Heads up" tone="info">New update available.</Alert>
            <Alert tone="success">Saved successfully.</Alert>
            <Alert tone="warning">Storage almost full.</Alert>
            <Alert tone="danger">Upload failed.</Alert>
          </div>
          <span class="gcap">Alert</span>
        </div>
        <div class="gitem">
          <EmptyState title="No posts yet" message="Schedule your first post to get started.">
            <Button size="sm" variant="secondary">New post</Button>
          </EmptyState>
          <span class="gcap">EmptyState</span>
        </div>
        <div class="gitem">
          <Button variant="secondary" @click="toastOpen = true">Show toast</Button>
          <Toast v-model="toastOpen" title="Saved" message="Brand kit updated." tone="success" />
          <span class="gcap">Toast</span>
        </div>
      </div>
    </section>
  </div>
</template>
