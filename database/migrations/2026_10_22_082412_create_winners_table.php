<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('winners', function (Blueprint $table) {
            $table->id();
            $table->foreignId('prize_id')->constrained('prizes')->cascadeOnDelete();
            $table->foreignId('participant_id')->constrained('participants')->cascadeOnDelete();
            $table->string('tnkb', 50);
            $table->string('nama_pemilik');
            $table->text('alamat');
            $table->string('prize_name');
            $table->string('prize_category');
            $table->timestamp('drawn_at');
            $table->boolean('is_confirmed')->default(true);
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index(['prize_id', 'drawn_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('winners');
    }
};
